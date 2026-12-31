import { Router } from 'express';
import { saveContact } from '../services/contact.js';
import { asyncHandler, jsonSuccess } from '../utils/http.js';

export const contactRouter = Router();

contactRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    await saveContact(req);
    return jsonSuccess(
      res,
      { message: 'Your message has been submitted successfully.' },
      201,
    );
  }),
);
