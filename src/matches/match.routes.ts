import { Router } from 'express';
import { z } from 'zod';
import { MatchInput } from './match.model.ts';
import type { MatchRepository } from './match.repository.ts';

const IdParam = z.coerce.number().int().positive();

export function createMatchRouter(matches: MatchRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await matches.list());
  });

  router.get('/:id', async (req, res) => {
    const match = await matches.findById(IdParam.parse(req.params.id));
    if (!match) {
      res.status(404).json({ error: 'Partida no encontrada' });
      return;
    }
    res.json(match);
  });

  router.post('/', async (req, res) => {
    const input = MatchInput.parse(req.body);
    res.status(201).json(await matches.create(input));
  });

  router.put('/:id', async (req, res) => {
    const match = await matches.update(IdParam.parse(req.params.id), MatchInput.parse(req.body));
    if (!match) {
      res.status(404).json({ error: 'Partida no encontrada' });
      return;
    }
    res.json(match);
  });

  router.delete('/:id', async (req, res) => {
    const removed = await matches.remove(IdParam.parse(req.params.id));
    res.status(removed ? 204 : 404).end();
  });

  return router;
}