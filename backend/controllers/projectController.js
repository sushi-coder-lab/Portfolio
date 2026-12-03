import mongoose from 'mongoose';
import Project from '../models/Project.js';
import { ApiError } from '../middleware/errorMiddleware.js';

/**
 * GET /api/projects
 * Return all projects sorted by featured status and displayOrder.
 */
export const getProjects = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.featured === 'true') {
      filter.featured = true;
    }

    const projects = await Project.find(filter)
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/projects/:id
 * Fetch a single project by MongoDB ObjectId or slug.
 */
export const getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { slug: id.toLowerCase() }] }
      : { slug: id.toLowerCase() };

    const project = await Project.findOne(query).lean();

    if (!project) {
      return next(new ApiError(404, 'Project not found.'));
    }

    return res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    return next(error);
  }
};
