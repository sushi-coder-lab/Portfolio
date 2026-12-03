import Experience from '../models/Experience.js';

/**
 * GET /api/experience
 * Return all experience and leadership entries sorted by displayOrder.
 */
export const getExperience = async (_req, res, next) => {
  try {
    const experience = await Experience.find().sort({ displayOrder: 1 }).lean();

    return res.status(200).json({
      success: true,
      count: experience.length,
      data: experience,
    });
  } catch (error) {
    return next(error);
  }
};
