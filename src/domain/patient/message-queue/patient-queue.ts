import {
  PatientVOSchema,
  patientVOSchema
} from '@/domain/patient/schema/patientVO-schema';
import { getUpdatePatient } from '@/domain/patient/service/patient-server-service';
import { setShareUpdatedPatient } from '@/domain/patient/state/store/use-share-updated-patient';
import { updatePatientInCache } from '@/domain/patient/utils/patient-cache-updater';
import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useQueryClient } from '@tanstack/react-query';

// 기본 이벤트 타입
type BaseEvent = {
  patientId: string;
  hospitalId: string;
  updaterId: string;
};

// Input Field 이벤트 타입
type InputFieldEvent = BaseEvent & {
  type: 'INPUT_FIELD_UPDATE';
  fieldId: PatientInputFieldId;
  value: any;
  status: 'EDIT' | 'DONE';
};

// Table 업데이트 이벤트 타입
type TableUpdateEvent = BaseEvent & {
  type: 'TABLE_UPDATE';
  fieldId?: PatientInputFieldId;
};

// 큐 상태 타입
type QueueState = {
  immediateQueue: InputFieldEvent[];
  batchQueue: TableUpdateEvent[];
  isProcessing: boolean;
};

// 메시지 큐 옵션 타입
type MessageQueueOptions = {
  batchSize?: number;
  batchInterval?: number;
  maxRetries?: number;
  maxQueueSize?: number;
};

// 메시지 큐 클래스
class PatientMessageQueue {
  private state: QueueState;
  private options: Required<MessageQueueOptions>;
  private timer: NodeJS.Timeout | null = null;
  private immediateTimer: NodeJS.Timeout | null = null; // 즉시 처리용 타이머 추가
  private queryClient: ReturnType<typeof useQueryClient> | null = null;

  constructor(options: MessageQueueOptions = {}) {
    this.state = {
      immediateQueue: [],
      batchQueue: [],
      isProcessing: false
    };

    this.options = {
      batchSize: options.batchSize ?? 5, // 최대 5개로 수정
      batchInterval: options.batchInterval ?? 200, // 200ms로 조정
      maxRetries: options.maxRetries ?? 3,
      maxQueueSize: options.maxQueueSize ?? 1000
    };
  }

  // QueryClient 설정
  public setQueryClient(queryClient: ReturnType<typeof useQueryClient>): void {
    this.queryClient = queryClient;
  }

  // 즉시 처리 메서드 (UI 상태 업데이트)
  public handleImmediateUpdate(event: InputFieldEvent): void {
    if (this.state.immediateQueue.length >= this.options.maxQueueSize) {
      console.warn('Immediate queue is full, dropping oldest events');
      this.state.immediateQueue.shift();
    }

    this.state.immediateQueue.push(event);
    this.scheduleImmediateProcessing();
  }

  // 배치 처리 메서드 (서버 동기화)
  public handleBatchUpdate(event: TableUpdateEvent): void {
    if (this.state.batchQueue.length >= this.options.maxQueueSize) {
      console.warn('Batch queue is full, processing immediately');
      this.processBatchQueue();
    }

    this.state.batchQueue.push(event);
    this.scheduleBatchProcessing();
  }

  // 즉시 처리 스케줄링
  private scheduleImmediateProcessing(): void {
    // 기존 즉시 처리 타이머가 있다면 취소
    if (this.immediateTimer) {
      clearTimeout(this.immediateTimer);
      this.immediateTimer = null;
    }

    // 즉시 처리는 다음 틱에서 실행
    this.immediateTimer = setTimeout(() => {
      this.processImmediateQueue();
      this.immediateTimer = null;
    }, 0);
  }

  // 배치 처리 스케줄링
  private scheduleBatchProcessing(): void {
    if (this.timer || this.state.isProcessing) return; // 이미 스케줄되었거나 처리 중인 경우 중복 방지

    this.timer = setTimeout(() => {
      this.processBatchQueue();
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    }, this.options.batchInterval);
  }

  // 즉시 처리 큐 실행
  private processImmediateQueue(): void {
    const batch = [...this.state.immediateQueue];
    this.state.immediateQueue = [];

    batch.forEach((event) => {
      try {
        setShareUpdatedPatient({
          fieldId: event.fieldId,
          patientId: event.patientId,
          updatedPatient: {
            id: event.patientId,
            [event.fieldId.toLowerCase()]: event.value
          } as unknown as PatientVOSchema
        });
      } catch (error) {
        console.error('Immediate update failed:', error, event);
      }
    });
  }

  // 배치 처리 큐 실행 (진입점)
  private async processBatchQueue(): Promise<void> {
    if (this.state.isProcessing || this.state.batchQueue.length === 0) return;

    this.state.isProcessing = true;

    // 타이머를 즉시 취소하고 해제하여 다음 스케줄링이 가능하도록 함
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }

    try {
      // 1. 현재 큐에 있는 모든 이벤트를 가져와 중복을 제거하고 처리 큐를 생성합니다.
      const allEvents = [...this.state.batchQueue];
      const uniqueLatestEventsMap = this.deduplicateEvents(allEvents);
      const processingQueue = Array.from(uniqueLatestEventsMap.values());
      this.state.batchQueue = []; // 원본 큐는 비웁니다.

      console.log(
        `Starting batch processing for ${processingQueue.length} unique updates.`
      );

      // 2. 처리 큐가 빌 때까지 청크 단위로 비동기 처리합니다.
      while (processingQueue.length > 0) {
        const chunk = processingQueue.splice(0, this.options.batchSize);
        console.log(
          `Processing chunk of ${chunk.length}. Remaining in queue: ${processingQueue.length}`
        );

        await this.updateTableDataBatch(chunk);

        // 다음 청크를 처리하기 전에 지연 시간을 둡니다.
        if (processingQueue.length > 0) {
          await new Promise((resolve) =>
            setTimeout(resolve, this.options.batchInterval)
          );
        }
      }
    } finally {
      this.state.isProcessing = false;
      console.log('Batch processing finished.');

      // 모든 처리가 끝난 후, 그 사이에 쌓인 이벤트가 있다면 다시 스케줄링합니다.
      if (this.state.batchQueue.length > 0) {
        this.scheduleBatchProcessing();
      }
    }
  }

  // 이벤트 중복 제거 (같은 환자의 최신 이벤트만 유지)
  private deduplicateEvents(
    events: TableUpdateEvent[]
  ): Map<string, TableUpdateEvent> {
    const latestEvents = new Map<string, TableUpdateEvent>();
    for (const event of events) {
      // 같은 patientId에 대해서는 마지막 이벤트로 덮어씁니다.
      // API 호출 시 항상 최신 데이터를 가져오므로 timestamp 비교는 불필요합니다.
      latestEvents.set(event.patientId, event);
    }
    return latestEvents;
  }

  // 테이블 데이터 배치 업데이트
  private async updateTableDataBatch(
    events: TableUpdateEvent[]
  ): Promise<void> {
    if (!this.queryClient) {
      console.error('QueryClient not set');
      return;
    }

    const fetchPromises = events.map(async (event) => {
      try {
        const fetchedData = await this.queryClient!.fetchQuery({
          queryKey: createQueryKey.patient.byId(event.patientId),
          queryFn: () => getUpdatePatient(event.patientId),
          staleTime: 0,
          gcTime: 0
        });

        const { data: updatedPatient, error } =
          patientVOSchema.safeParse(fetchedData);

        if (error) throw error;

        // 1. 캐시 업데이트
        await updatePatientInCache(this.queryClient!, updatedPatient);

        // 2. 다이얼로그(폼) 필드 업데이트
        if (event.fieldId) {
          setShareUpdatedPatient({
            patientId: event.patientId,
            fieldId: event.fieldId,
            updatedPatient: updatedPatient
          });
        }

        // 3. 개별 환자 캐시 제거
        this.queryClient!.removeQueries({
          queryKey: createQueryKey.patient.byId(event.patientId)
        });
      } catch (error) {
        console.error(
          `Failed to update patient in batch ${event.patientId}:`,
          error
        );
      }
    });

    await Promise.allSettled(fetchPromises);
    if (
      events.some(
        (event) =>
          event.fieldId === 'LOCATION_CODE_ID' ||
          event.fieldId === 'REFER_CODE_ID' ||
          event.fieldId === 'MEMO'
      )
    ) {
      this.queryClient.invalidateQueries({
        queryKey: createQueryKey.patient.dahsboard()
      });
    }

    console.log(`Batch chunk of ${events.length} processed.`);
  }

  // 타이머 시작
  public start(): void {
    console.log('PatientMessageQueue started');
  }

  // 타이머 정지
  public stop(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.immediateTimer) {
      clearTimeout(this.immediateTimer);
      this.immediateTimer = null;
    }
    console.log('PatientMessageQueue stopped');
  }

  // 큐 상태 조회
  public getState(): QueueState {
    return { ...this.state };
  }

  // 큐 초기화
  public clear(): void {
    this.state = {
      immediateQueue: [],
      batchQueue: [],
      isProcessing: false
    };
    this.stop();
  }

  // 큐 상태 디버깅용
  public getStats() {
    return {
      immediateQueueSize: this.state.immediateQueue.length,
      batchQueueSize: this.state.batchQueue.length,
      isProcessing: this.state.isProcessing,
      options: this.options
    };
  }
}

// 싱글톤 인스턴스
export const patientMessageQueue = new PatientMessageQueue({
  batchSize: 5,
  batchInterval: 100,
  maxQueueSize: 500
});

export type { InputFieldEvent, QueueState, TableUpdateEvent };
