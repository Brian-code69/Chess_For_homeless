import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app/create-app.ts';
import { createPool } from '../../src/shared/db.ts';

try {
  process.loadEnvFile('.env');
} catch {
  // En CI no hay .env.
}

const pool = createPool(process.env.TEST_DATABASE_URL!);
const app = createApp({ pool });

beforeEach(async () => {
  await pool.query('TRUNCATE matches RESTART IDENTITY');
});

afterAll(async () => {
  await pool.end();
});

describe('API /api/matches', () => {
  it('crea una partida y la devuelve en la lista', async () => {
    const created = await request(app)
      .post('/api/matches')
      .send({ whitePlayer: 'Ana', blackPlayer: 'Luis', mode: 'blitz' });
    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({
      id: 1,
      whitePlayer: 'Ana',
      blackPlayer: 'Luis',
      mode: 'blitz',
      status: 'pending',
    });

    const list = await request(app).get('/api/matches');
    expect(list.status).toBe(200);
    expect(list.body).toHaveLength(1);
  });

  it('rechaza datos inválidos con 400', async () => {
    const res = await request(app)
      .post('/api/matches')
      .send({ whitePlayer: '   ', blackPlayer: 'Luis' });
    expect(res.status).toBe(400);
  });

  it('edita una partida existente', async () => {
    await request(app)
      .post('/api/matches')
      .send({ whitePlayer: 'Ana', blackPlayer: 'Luis' });
    const res = await request(app)
      .put('/api/matches/1')
      .send({ whitePlayer: 'Ana', blackPlayer: 'Luis', status: 'finished', result: '1-0' });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ status: 'finished', result: '1-0' });
  });

  it('elimina una partida y luego responde 404', async () => {
    await request(app)
      .post('/api/matches')
      .send({ whitePlayer: 'Ana', blackPlayer: 'Luis' });
    expect((await request(app).delete('/api/matches/1')).status).toBe(204);
    expect((await request(app).get('/api/matches/1')).status).toBe(404);
  });
});