// Prueba de integración: la API completa contra un PostgreSQL REAL (base app_test).
// Requisito: la base debe estar corriendo →  docker compose up -d
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app/create-app.ts';
import { createPool } from '../../src/shared/db.ts';

try {
  process.loadEnvFile('.env');
} catch {
  // En CI no hay .env.
}

const pool = createPool(process.env.TEST_DATABASE_URL!);
const app = createApp({ pool });

beforeAll(async () => {
  await pool.query('SELECT 1');
});

afterAll(async () => {
  await pool.end();
});

describe('API tras reorganización por dominio (H2.1)', () => {
  it('GET /api/health responde ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('la ruta obsoleta /api/tasks devuelve 404', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(404);
  });
});