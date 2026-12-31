import { Router } from 'express';
import { jsonSuccess } from '../utils/http.js';

export const healthRouter = Router();

healthRouter.get('/', (req, res) => jsonSuccess(res, { status: 'ok' }));
