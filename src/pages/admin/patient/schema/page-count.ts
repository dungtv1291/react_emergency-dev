import { z } from 'zod';

export const transferPatientPageCount = z.number();
export type TransferPatientPageCount = z.infer<typeof transferPatientPageCount>;
