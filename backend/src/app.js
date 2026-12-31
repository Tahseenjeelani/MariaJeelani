import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { adminAuth } from './middleware/adminAuth.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { createRateLimiter, envNumber } from './middleware/rateLimiter.js';
import { adminRouter } from './routes/admin.js';
import { contactRouter } from './routes/contact.js';
import { healthRouter } from './routes/health.js';
import { visitRouter } from './routes/visit.js';

function configuredOrigins() {
  const configured = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean);
  if (configured.length) return configured;
  if (process.env.NODE_ENV === 'production') return [];
  return [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:3100',
    'http://127.0.0.1:3100',
  ];
}

function corsOrigin(origin, callback) {
  if (!origin) return callback(null, true);
  const normalized = origin.replace(/\/$/, '');
  const origins = configuredOrigins();
  const allowed = origins.some((candidate) => {
    if (candidate === '*') return process.env.NODE_ENV !== 'production';
    return candidate === normalized;
  });
  if (allowed) return callback(null, true);
  const error = new Error('Origin not allowed.');
  error.status = 403;
  error.expose = true;
  return callback(error);
}

export function createApp(options = {}) {
  const app = express();
  app.locals.db = options.db;
  app.locals.auth = options.auth;
  app.set('trust proxy', process.env.TRUST_PROXY === 'true' ? 1 : false);
  app.disable('x-powered-by');

  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(cors({
    origin: corsOrigin,
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600,
  }));
  app.use(express.json({ limit: '16kb' }));

  const contactLimiter = options.contactLimiter || createRateLimiter({
    windowMs: envNumber('CONTACT_RATE_LIMIT_WINDOW_MS', 15 * 60 * 1000),
    max: envNumber('CONTACT_RATE_LIMIT_MAX', 10),
    message: 'Too many contact submissions. Please try again later.',
  });
  const visitLimiter = options.visitLimiter || createRateLimiter({
    windowMs: envNumber('VISIT_RATE_LIMIT_WINDOW_MS', 60 * 1000),
    max: envNumber('VISIT_RATE_LIMIT_MAX', 60),
    message: 'Too many visit requests. Please try again later.',
  });
  const adminLimiter = options.adminLimiter || createRateLimiter({
    windowMs: envNumber('ADMIN_RATE_LIMIT_WINDOW_MS', 15 * 60 * 1000),
    max: envNumber('ADMIN_RATE_LIMIT_MAX', 120),
    message: 'Too many administrator requests. Please try again later.',
  });

  app.use('/api/contact', contactLimiter, contactRouter);
  app.use('/api/visit', visitLimiter, visitRouter);
  // Authentication runs before the admin limiter so every protected request is verified.
  app.use('/api/admin', adminAuth, adminLimiter, adminRouter);
  app.use('/api/health', healthRouter);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
