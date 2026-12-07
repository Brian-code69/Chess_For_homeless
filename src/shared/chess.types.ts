// Tipos compartidos del dominio de ajedrez entre cliente y servidor (H2.4)

export type PieceColor = 'white' | 'black';

export type PieceType = 'pawn' | 'knight' | 'bishop' | 'rook' | 'queen' | 'king';

export type GameStatus = 'in_progress' | 'checkmate' | 'stalemate' | 'draw' | 'aborted';

export type GameResult = '1-0' | '0-1' | '1/2-1/2';

export interface ChessMoveDTO {
  plyNumber: number;
  san: string;
  uci: string;
  fenAfter: string;
}

export interface GameSummaryDTO {
  id: number;
  status: GameStatus;
  aiSide: PieceColor;
  searchDepth: number;
  fen: string;
  result: GameResult | null;
  createdAt: string;
}