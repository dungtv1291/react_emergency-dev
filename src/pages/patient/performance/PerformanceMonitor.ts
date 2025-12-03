// Performance monitoring utility class
export class PerformanceMonitor {
  static instance: PerformanceMonitor | null = null;
  startTime: number = 0;
  filterStartTime: number = 0;
  filterEndTime: number = 0;
  renderEndTime: number = 0;
  paintEndTime: number = 0;
  action: string = '';
  initRowCount: number = 0;
  filteredRowCount: number = 0;
  dataSize: number = 0;
  measureId: number | null = null;

  static getInstance() {
    if (!this.instance) {
      this.instance = new PerformanceMonitor();
    }
    return this.instance;
  }

  startInitialRender(rowCount: number, dataSize: number) {
    this.reset();
    this.startTime = performance.now();
    this.action = '초기 페이지 로딩';
    this.initRowCount = rowCount;
    this.dataSize = dataSize;
    console.log(`⏱️ ${this.action} 시작`);
  }

  startFilterMeasure(action: string, rowCount: number) {
    this.reset();
    this.startTime = performance.now();
    this.filterStartTime = performance.now();
    this.action = action;
    this.initRowCount = rowCount;
    console.log(`⏱️ ${this.action} 시작`);
  }

  markFilterEnd(filteredRowCount: number) {
    if (this.filterStartTime > 0 && this.filterEndTime === 0) {
      this.filterEndTime = performance.now();
      this.filteredRowCount = filteredRowCount;
      const filterTime = this.filterEndTime - this.filterStartTime;
      console.log(`⏱️ ${this.action} - 필터링 완료`, {
        필터링시간: `${filterTime.toFixed(2)}ms`,
        필터이전행수: this.initRowCount,
        필터이후행수: filteredRowCount
      });
    }
  }

  markRenderEnd() {
    if (this.filterEndTime > 0 && this.renderEndTime === 0) {
      this.renderEndTime = performance.now();
      const renderTime = this.renderEndTime - this.filterEndTime;
      console.log(`⏱️ ${this.action} - 렌더링 완료`, {
        렌더링시간: `${renderTime.toFixed(2)}ms`
      });

      // 다음 프레임에서 페인트 완료 시간 측정
      this.measureId = requestAnimationFrame(() => this.markPaintEnd());
    }
  }

  markPaintEnd() {
    if (this.renderEndTime > 0 && this.paintEndTime === 0) {
      this.paintEndTime = performance.now();
      const paintTime = this.paintEndTime - this.renderEndTime;
      const totalTime = this.paintEndTime - this.startTime;

      console.log(`⏱️ ${this.action} - 완료`, {
        필터링시간: `${(this.filterEndTime - this.filterStartTime).toFixed(2)}ms`,
        렌더링시간: `${(this.renderEndTime - this.filterEndTime).toFixed(2)}ms`,
        페인팅시간: `${paintTime.toFixed(2)}ms`,
        총소요시간: `${totalTime.toFixed(2)}ms`,
        초기데이터행수: this.initRowCount,
        필터링후행수: this.filteredRowCount
      });
    }
  }

  markInitialRenderComplete() {
    if (this.startTime > 0 && this.action === '초기 페이지 로딩') {
      const endTime = performance.now();
      const totalTime = endTime - this.startTime;
      console.log(`⏱️ 초기 페이지 로딩 완료`, {
        데이터크기: `${this.dataSize} bytes`,
        총소요시간: `${totalTime.toFixed(2)}ms`,
        데이터행수: this.initRowCount
      });
      this.reset();
    }
  }

  reset() {
    this.startTime = 0;
    this.filterStartTime = 0;
    this.filterEndTime = 0;
    this.renderEndTime = 0;
    this.paintEndTime = 0;
    this.action = '';
    this.initRowCount = 0;
    this.filteredRowCount = 0;
    if (this.measureId !== null) {
      cancelAnimationFrame(this.measureId);
      this.measureId = null;
    }
  }
}
