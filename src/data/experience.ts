import experienceData from '../../server/data/experience.json';

export interface ExperienceData {
  id: string;
  number: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  highlights: string[];
  logo?: string;
  accent: string;
}

export const EXPERIENCE = experienceData as ExperienceData[];
