import { useEffect, useState } from 'react';

/**
 * Track which section ID is currently in view for navbar active state.
 */
export const useActiveSection = (sectionIds = []) => {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    if (!sectionIds.length) return undefined;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeId;
};
