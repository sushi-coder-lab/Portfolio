import { createContext, useCallback, useEffect, useState } from 'react';
import { fetchExperience, fetchProjects, fetchSkills } from '../services/api';

export const PortfolioContext = createContext(null);

export const PortfolioProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experience, setExperience] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadPortfolioData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [projectsRes, skillsRes, experienceRes] = await Promise.all([
        fetchProjects(),
        fetchSkills(),
        fetchExperience(),
      ]);

      setProjects(projectsRes.data || []);
      setSkills(skillsRes.data || []);
      setExperience(experienceRes.data || []);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        'Unable to reach the portfolio API server. Please ensure the backend and MongoDB are running.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPortfolioData();
  }, [loadPortfolioData]);

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        skills,
        experience,
        loading,
        error,
        retry: loadPortfolioData,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};
