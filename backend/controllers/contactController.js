import crypto from 'crypto';
import Contact from '../models/Contact.js';
import { ApiError } from '../middleware/errorMiddleware.js';
import { validateContactPayload } from '../utils/sanitize.js';

/**
 * POST /api/contact
 * Validate, check for recent duplicates, and store a contact inquiry in MongoDB.
 */
export const submitContactMessage = async (req, res, next) => {
  try {
    const { isValid, errors, data } = validateContactPayload(req.body);

    if (!isValid) {
      return next(new ApiError(400, 'Please check the form fields and try again.', errors));
    }

    // Basic duplicate submission guard: same email + subject within last 10 minutes
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
    const duplicate = await Contact.findOne({
      email: data.email,
      subject: data.subject,
      createdAt: { $gte: tenMinutesAgo },
    }).lean();

    if (duplicate) {
      return next(
        new ApiError(
          429,
          'A message with the same subject was already received recently. Thank you for reaching out!'
        )
      );
    }

    const clientIp = req.ip || req.socket?.remoteAddress || '';
    const ipHash = clientIp
      ? crypto.createHash('sha256').update(clientIp).digest('hex').slice(0, 16)
      : undefined;

    const savedContact = await Contact.create({
      ...data,
      ipHash,
    });

    return res.status(201).json({
      success: true,
      message: 'Your message has been received. Thank you for connecting!',
      data: {
        id: savedContact._id,
        name: savedContact.name,
        email: savedContact.email,
        subject: savedContact.subject,
        createdAt: savedContact.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
};
