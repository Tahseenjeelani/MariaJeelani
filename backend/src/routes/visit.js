import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { dbFor } from '../services/request.js';
import { asyncHandler, HttpError, jsonSuccess } from '../utils/http.js';

export const visitRouter = Router();

visitRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    try {
      await dbFor(req).collection('stats').doc('site_visits').set(
        {
          count: FieldValue.increment(1),
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );
    } catch (error) {
      if (error instanceof HttpError) throw error;
      throw new HttpError(503, 'Unable to record this visit. Please try again.');
    }
    return jsonSuccess(res, { message: 'Visit recorded.' });
  }),
);
