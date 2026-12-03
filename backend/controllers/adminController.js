import Project from '../models/Project.js';
import Contact from '../models/Contact.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import { ApiError } from '../middleware/errorMiddleware.js';

export const getContactMessages = async (_req, res, next) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    return next(error);
  }
};

export const createProject = async (req, res, next) => {
  try {
    const project = await Project.create(req.body);
    return res.status(201).json({ success: true, data: project });
  } catch (error) {
    return next(error);
  }
};

export const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!project) return next(new ApiError(404, 'Project not found.'));
    return res.status(200).json({ success: true, data: project });
  } catch (error) {
    return next(error);
  }
};

export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return next(new ApiError(404, 'Project not found.'));
    return res.status(200).json({ success: true, message: 'Project deleted.' });
  } catch (error) {
    return next(error);
  }
};

export const upsertSkillCategory = async (req, res, next) => {
  try {
    const { category } = req.body;
    const skill = await Skill.findOneAndUpdate({ category }, req.body, {
      new: true,
      upsert: true,
      runValidators: true,
    });
    return res.status(200).json({ success: true, data: skill });
  } catch (error) {
    return next(error);
  }
};

export const updateExperience = async (req, res, next) => {
  try {
    const entry = await Experience.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!entry) return next(new ApiError(404, 'Experience entry not found.'));
    return res.status(200).json({ success: true, data: entry });
  } catch (error) {
    return next(error);
  }
};
