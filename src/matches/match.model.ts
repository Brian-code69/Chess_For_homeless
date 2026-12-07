import { z } from 'zod';

export const MatchMode = z.enum(['blitz', 'rapid', 'classical']);
export const MatchStatus = z.enum(['pending', 'active', 'finished']);
export const MatchResult = z.enum(['1-0', '0-1', '1/2-1/2']);

export const MatchInput = z.object({
  whitePlayer: z.string().trim().min(1).max(80),
  blackPlayer: z.string().trim().min(1).max(80),
  mode: MatchMode.default('rapid'),
  status: MatchStatus.default('pending'),
  result: MatchResult.nullable().optional().default(null),
});

export type MatchInput = z.infer<typeof MatchInput>;

export type Match = {
  id: number;
  whitePlayer: string;
  blackPlayer: string;
  mode: z.infer<typeof MatchMode>;
  status: z.infer<typeof MatchStatus>;
  result: z.infer<typeof MatchResult> | null;
  createdAt: string;
};