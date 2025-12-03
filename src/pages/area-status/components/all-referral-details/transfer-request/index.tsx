import { useFetchTransferRequestAvailablePatientQuery } from "@/domain/transfer/state/query/use-fetch-transfer-request-available-patient-query";
import { FormTransferRequest } from "./form-transfer-request";
import { PatientInformationTable } from "./patient-information-table";
import { Button } from "@/components/ui/button";
import { useMutatePostTransferRequestPatient } from "@/domain/transfer/state/mutate/use-mutate-post-transfer-request-patient";
import { GlobalAlertDialogProps } from "@/global-state/types/global-alert-dialog";

export const TransferRequest = ({ hospitalId, hospitalNm }: { hospitalId: string, hospitalNm: string } & GlobalAlertDialogProps) => {
    const { data } = useFetchTransferRequestAvailablePatientQuery();
    const { isPending } = useMutatePostTransferRequestPatient();    
    return (
        <div>
            <div className="flex gap-4 pb-3">
                <PatientInformationTable data={data ?? []} />
                <FormTransferRequest hospitalId={hospitalId} hospitalNm={hospitalNm} />
            </div>
            <hr className='border-t border-[#3B3B3D]' />
            <Button variant='destructive' size='sm' className='float-right mt-4' type='submit' form='transfer-request-form' disabled={isPending}>
                전원요청하기
            </Button>
        </div>
    );
};

export default TransferRequest;