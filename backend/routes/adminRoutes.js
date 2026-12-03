import express from 'express';
import { requireAdminAuth } from '../middleware/adminAuth.js';
import {
  getContactMessages,
  createProject,
  updateProject,
  deleteProject,
  upsertSkillCategory,
  updateExperience,
} from '../controllers/adminController.js';

const router = express.Router();

// All admin routes require timing-safe Bearer token verification
router.use(requireAdminAuth);

router.get('/contacts', getContactMessages);
router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);
router.put('/skills', upsertSkillCategory);
router.put('/experience/:id', updateExperience);

export default router;
