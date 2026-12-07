// Datos de prueba (historia H10.3). Ejecuta:  npm run seed
//
// Genera 10.000 partidas de ajedrez de ejemplo (además de perfiles, etiquetas ECO,
// jugadas y evaluaciones del motor) usando generate_series de PostgreSQL.
// El script es reproducible: limpia lo anterior en una transacción y deja siempre los mismos datos.
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE_URL. Copia .env.example a .env.');
  process.exit(1);
}

const TOTAL_GAMES = 10_000;
const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query('BEGIN');

  await client.query(`
    TRUNCATE TABLE
      game_opening_tags,
      engine_evaluations,
      moves,
      games,
      opening_tags,
      player_profiles
    RESTART IDENTITY CASCADE
  `);

  // 1. Perfiles de jugadores (50 perfiles)
  await client.query(`
    INSERT INTO player_profiles (display_name, preferred_depth, preferred_side)
    SELECT
      'Jugador_' || n,
      (n % 6) + 1,
      CASE WHEN n % 2 = 0 THEN 'white' ELSE 'black' END
    FROM generate_series(1, 50) AS n
  `);

  // 2. Etiquetas de apertura ECO (20 aperturas)
  await client.query(`
    INSERT INTO opening_tags (eco_code, name, category)
    SELECT
      chr(65 + ((n - 1) % 5)) || lpad(((n * 7) % 100)::text, 2, '0'),
      'Apertura de prueba ' || n,
      CASE (n % 3)
        WHEN 0 THEN 'Abierta'
        WHEN 1 THEN 'Semiabierta'
        ELSE 'Cerrada'
      END
    FROM generate_series(1, 20) AS n
  `);

  // 3. 10.000 partidas de ajedrez
  await client.query(
    `INSERT INTO games (player_id, status, ai_side, search_depth, fen, result, created_at)
     SELECT
       ((n - 1) % 50) + 1,
       CASE (n % 5)
         WHEN 0 THEN 'in_progress'
         WHEN 1 THEN 'checkmate'
         WHEN 2 THEN 'stalemate'
         WHEN 3 THEN 'draw'
         ELSE 'aborted'
       END,
       CASE WHEN n % 2 = 0 THEN 'black' ELSE 'white' END,
       (n % 6) + 1,
       'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
       CASE (n % 5)
         WHEN 0 THEN NULL
         WHEN 1 THEN '1-0'
         WHEN 2 THEN '1/2-1/2'
         WHEN 3 THEN '1/2-1/2'
         ELSE '0-1'
       END,
       now() - (n || ' minutes')::interval
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL_GAMES],
  );

  // 4. Jugadas iniciales (10.000 jugadas, una por partida) y evaluaciones del motor
  await client.query(
    `INSERT INTO moves (game_id, ply_number, san, uci, fen_after, played_at)
     SELECT
       n,
       1,
       CASE WHEN n % 2 = 0 THEN 'e4' ELSE 'd4' END,
       CASE WHEN n % 2 = 0 THEN 'e2e4' ELSE 'd2d4' END,
       'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1',
       now() - (n || ' minutes')::interval
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL_GAMES],
  );

  await client.query(
    `INSERT INTO engine_evaluations (move_id, eval_score, depth_reached, nodes_visited, elapsed_ms)
     SELECT
       n,
       ((n % 200) - 100),
       (n % 6) + 1,
       1500 + (n % 5000),
       25 + (n % 300)
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL_GAMES],
  );

  // 5. Relación N:M entre partidas y aperturas
  await client.query(
    `INSERT INTO game_opening_tags (game_id, opening_tag_id)
     SELECT
       n,
       ((n - 1) % 20) + 1
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL_GAMES],
  );

  await client.query('COMMIT');
  console.log(`Listo: ${TOTAL_GAMES.toLocaleString('es-VE')} partidas y registros relacionados insertados.`);
} catch (error) {
  await client.query('ROLLBACK');
  console.error('No se pudieron cargar los datos:', (error as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}