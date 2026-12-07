import type { Pool } from '../shared/db.ts';
import type { Match, MatchInput } from './match.model.ts';

type MatchRow = {
  id: number;
  white_player: string;
  black_player: string;
  mode: Match['mode'];
  status: Match['status'];
  result: Match['result'];
  created_at: Date;
};

const COLUMNS = 'id, white_player, black_player, mode, status, result, created_at';

function toMatch(row: MatchRow): Match {
  return {
    id: row.id,
    whitePlayer: row.white_player,
    blackPlayer: row.black_player,
    mode: row.mode,
    status: row.status,
    result: row.result,
    createdAt: row.created_at.toISOString(),
  };
}

export function createMatchRepository(pool: Pool) {
  return {
    async list(): Promise<Match[]> {
      const { rows } = await pool.query<MatchRow>(
        `SELECT ${COLUMNS} FROM matches ORDER BY created_at DESC, id DESC LIMIT 500`,
      );
      return rows.map(toMatch);
    },

    async findById(id: number): Promise<Match | null> {
      const { rows } = await pool.query<MatchRow>(
        `SELECT ${COLUMNS} FROM matches WHERE id = $1`,
        [id],
      );
      const row = rows[0];
      return row ? toMatch(row) : null;
    },

    async create(input: MatchInput): Promise<Match> {
      const { rows } = await pool.query<MatchRow>(
        `INSERT INTO matches (white_player, black_player, mode, status, result)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING ${COLUMNS}`,
        [input.whitePlayer, input.blackPlayer, input.mode, input.status, input.result ?? null],
      );
      return toMatch(rows[0]!);
    },

    async update(id: number, input: MatchInput): Promise<Match | null> {
      const { rows } = await pool.query<MatchRow>(
        `UPDATE matches
         SET white_player = $2, black_player = $3, mode = $4, status = $5, result = $6
         WHERE id = $1
         RETURNING ${COLUMNS}`,
        [id, input.whitePlayer, input.blackPlayer, input.mode, input.status, input.result ?? null],
      );
      const row = rows[0];
      return row ? toMatch(row) : null;
    },

    async remove(id: number): Promise<boolean> {
      const result = await pool.query('DELETE FROM matches WHERE id = $1', [id]);
      return (result.rowCount ?? 0) > 0;
    },
  };
}

export type MatchRepository = ReturnType<typeof createMatchRepository>;