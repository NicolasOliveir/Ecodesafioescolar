import { object, string, type InferType } from 'yup';

export const rankingSearchSchema = object({
  // 'classId' é opcional e pode ser 'all' ou um ID específico
  classId: string().optional().default('all').defined(),
  // 'period' é opcional e pode ser 'overall' ou 'monthly' (ou outros, se você quiser)
  period: string()
    .oneOf(['overall', 'monthly'])
    .optional()
    .default('overall')
    .defined(),
});

// Tipo inferido para os search params
export type RankingSearchParams = InferType<typeof rankingSearchSchema>;
