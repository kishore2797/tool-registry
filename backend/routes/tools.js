import { Router } from 'express';
import * as registry from '../core/registry.js';

const router = Router();

router.get('/', (req, res) => {
  res.json(registry.getTools());
});

router.post('/invoke', (req, res) => {
  const { name, arguments: args } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'name required' });
  }
  const result = registry.invoke(name, args || {});
  res.json(result);
});

router.post('/register', (req, res) => {
  const ok = registry.register(req.body);
  res.json({ registered: ok });
});

router.get('/history', (req, res) => {
  res.json(registry.getHistory());
});

export default router;
