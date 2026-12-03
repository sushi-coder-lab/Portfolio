import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import { seedProjects, seedSkills, seedExperience } from './seedData.js';

/**
 * Populate empty collections with initial portfolio data.
 * Safe to run multiple times without duplicating records.
 */
export const ensureInitialData = async () => {
  const [projectCount, skillCount, experienceCount] = await Promise.all([
    Project.countDocuments(),
    Skill.countDocuments(),
    Experience.countDocuments(),
  ]);

  if (projectCount === 0) {
    await Project.insertMany(seedProjects);
    console.log(`Seeded ${seedProjects.length} projects.`);
  }

  if (skillCount === 0) {
    await Skill.insertMany(seedSkills);
    console.log(`Seeded ${seedSkills.length} skill categories.`);
  }

  if (experienceCount === 0) {
    await Experience.insertMany(seedExperience);
    console.log(`Seeded ${seedExperience.length} experience entries.`);
  }
};

/**
 * CLI entry point (`npm run seed`) to reset and re-seed portfolio data.
 */
const runSeedCli = async () => {
  try {
    await connectDB();
    await Promise.all([
      Project.deleteMany({}),
      Skill.deleteMany({}),
      Experience.deleteMany({}),
    ]);

    await Project.insertMany(seedProjects);
    await Skill.insertMany(seedSkills);
    await Experience.insertMany(seedExperience);

    console.log('Portfolio database seeded successfully.');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Database seeding failed:', error.message);
    process.exit(1);
  }
};

if (process.argv[1] && process.argv[1].endsWith('seedDatabase.js')) {
  runSeedCli();
}
