import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import crypto from 'crypto';
import { z } from 'zod';
import Project from '../models/Project.js';
import Message from '../models/Message.js';
import { ApiError, asyncHandler } from '../middleware/error.js';
import { validate } from '../middleware/validate.js';

const router = Router();

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(80),
  email: z.string().trim().email('Please enter a valid email'),
  subject: z.string().trim().max(120).optional().default(''),
  message: z.string().trim().min(10, 'Message should be at least 10 characters').max(3000),
  // Honeypot: real users never fill this hidden field
  website: z.string().max(0).optional(),
});

// Constant-time comparison of the admin key so it can't be guessed by timing
function requireAdmin(req, _res, next) {
  const expected = process.env.ADMIN_KEY;
  const given = (req.headers.authorization || '').replace(/^Bearer /, '');
  if (!expected || given.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected))) {
    return next(new ApiError(401, 'Unauthorized'));
  }
  next();
}

router.get(
  '/projects',
  asyncHandler(async (_req, res) => {
    res.set('Cache-Control', 'public, max-age=300');
    res.json(await Project.find().sort({ order: 1 }).select('-__v'));
  })
);

router.post(
  '/contact',
  rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, message: { message: 'Too many messages — please try again later.' } }),
  validate(contactSchema),
  asyncHandler(async (req, res) => {
    const { website, ...data } = req.body;
    await Message.create(data);
    res.status(201).json({ message: "Thanks! Your message has been received — I'll get back to you soon." });
  })
);

router.get(
  '/messages',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    res.json(await Message.find().sort({ createdAt: -1 }).limit(200));
  })
);

router.patch(
  '/messages/:id/read',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const msg = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    if (!msg) throw new ApiError(404, 'Message not found');
    res.json(msg);
  })
);

export default router;
