import Skill from '../models/Skill.js';

/**
 * GET /api/skills
 * Return all skill categories sorted by displayOrder.
 */
export const getSkills = async (_req, res, next) => {
  try {
    const skills = await Skill.find().sort({ displayOrder: 1 }).lean();

    return res.status(200).json({
      success: true,
      count: skills.length,
      data: skills,
    });
  } catch (error) {
    return next(error);
  }
};
