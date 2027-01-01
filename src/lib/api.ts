import { ACHIEVEMENTS, AchievementData } from '../data/achievements';
import { BLOGS, BlogData } from '../data/blogs';
import { CERTIFICATES, CertificateData } from '../data/certificates';
import { EDUCATION, EducationData } from '../data/education';
import { EXPERIENCE, ExperienceData } from '../data/experience';
import { PROFILE } from '../data/profile';
import { PROJECTS, ProjectData } from '../data/projects';

export const API_BASE = import.meta.env.VITE_API_BASE || (import.meta.env.DEV ? 'http://localhost:4000' : '');
const ADMIN_TOKEN_KEY = 'portfolio_admin_token';

export interface ProfileData {
  githubUrl: string;
  githubImage: string;
  linkedinUrl: string;
  linkedinImage: string;
  email: string;
  phone: string;
}

export interface PortfolioContent {
  projects: ProjectData[];
  achievements: AchievementData[];
  certificates: CertificateData[];
  blogs: BlogData[];
  education: EducationData[];
  experience: ExperienceData[];
  profile: ProfileData;
}

export const fallbackContent: PortfolioContent = {
  projects: PROJECTS,
  achievements: ACHIEVEMENTS,
  certificates: CERTIFICATES,
  blogs: BLOGS,
  education: EDUCATION,
  experience: EXPERIENCE,
  profile: PROFILE,
};

export const normalizeExternalUrl = (url?: string): string => {
  const trimmed = String(url || '').trim();
  if (!trimmed || trimmed === '#') return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/')) return trimmed;
  return `https://${trimmed}`;
};

const ensureStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.map((item) => String(item || '')).filter(Boolean) : [];

const sanitizeProjects = (items: unknown): ProjectData[] =>
  Array.isArray(items)
    ? items
        .filter((item): item is Record<string, any> => Boolean(item && typeof item === 'object'))
        .map((item, idx) => ({
          id: String(item.id || `project-${idx + 1}`),
          number: String(item.number || String(idx + 1).padStart(2, '0')),
          category: String(item.category || 'Project'),
          name: String(item.name || 'Untitled Project'),
          description: String(item.description || ''),
          impact: String(item.impact || ''),
          liveUrl: String(item.liveUrl || '#'),
          githubUrl: String(item.githubUrl || '#'),
          tech: Array.isArray(item.tech) ? item.tech.map(String) : item.tech ? [String(item.tech)] : [],
          heroImage: String(item.heroImage || ''),
          galleryImages: ensureStringArray(item.galleryImages),
          col1Image2: String(item.col1Image2 || ''),
          col2Image: String(item.col2Image || ''),
          accent: String(item.accent || '#7EB8F7'),
          year: String(item.year || ''),
        }))
    : [];

const sanitizeAchievements = (items: unknown): AchievementData[] =>
  Array.isArray(items)
    ? items
        .filter((item): item is Record<string, any> => Boolean(item && typeof item === 'object'))
        .map((item, idx) => ({
          id: String(item.id || `achievement-${idx + 1}`),
          number: String(item.number || String(idx + 1).padStart(2, '0')),
          title: String(item.title || 'Untitled Achievement'),
          issuer: String(item.issuer || ''),
          date: String(item.date || ''),
          category: String(item.category || 'Achievement'),
          summary: String(item.summary || ''),
          details: String(item.details || ''),
          highlights: ensureStringArray(item.highlights),
          skills: ensureStringArray(item.skills),
          certificateUrl: item.certificateUrl ? String(item.certificateUrl) : '',
          image: item.image ? String(item.image) : '',
          galleryImages: ensureStringArray(item.galleryImages),
          accent: String(item.accent || '#4ADE80'),
        }))
    : [];

const sanitizeCertificates = (items: unknown): CertificateData[] =>
  Array.isArray(items)
    ? items
        .filter((item): item is Record<string, any> => Boolean(item && typeof item === 'object'))
        .map((item, idx) => ({
          id: String(item.id || `certificate-${idx + 1}`),
          number: String(item.number || String(idx + 1).padStart(2, '0')),
          title: String(item.title || 'Untitled Certificate'),
          issuer: String(item.issuer || ''),
          date: String(item.date || ''),
          category: String(item.category || 'Certificate'),
          summary: String(item.summary || ''),
          details: String(item.details || ''),
          highlights: ensureStringArray(item.highlights),
          skills: ensureStringArray(item.skills),
          certificateUrl: item.certificateUrl ? String(item.certificateUrl) : '',
          image: item.image ? String(item.image) : '',
          accent: String(item.accent || '#38BDF8'),
        }))
    : [];

const sanitizeEducation = (items: unknown): EducationData[] =>
  Array.isArray(items)
    ? items
        .filter((item): item is Record<string, any> => Boolean(item && typeof item === 'object'))
        .map((item, idx) => ({
          id: String(item.id || `education-${idx + 1}`),
          number: String(item.number || String(idx + 1).padStart(2, '0')),
          college: String(item.college || ''),
          degree: String(item.degree || ''),
          branch: String(item.branch || ''),
          year: String(item.year || ''),
          score: String(item.score || ''),
          logo: item.logo ? String(item.logo) : '',
          accent: String(item.accent || '#F59E0B'),
        }))
    : [];

const sanitizeExperience = (items: unknown, fallbackOnEmpty = true): ExperienceData[] =>
  Array.isArray(items)
    ? items
        .filter((item): item is Record<string, any> => Boolean(item && typeof item === 'object'))
        .map((item, idx) => {
          const id = String(item.id || `experience-${idx + 1}`);
          const fallbackMatch = fallbackOnEmpty ? EXPERIENCE.find((e) => e.id === id) : undefined;
          return {
            id,
            number: String(item.number || String(idx + 1).padStart(2, '0')),
            company: String(item.company || ''),
            role: String(item.role || ''),
            duration: String(item.duration || ''),
            location: String(item.location || ''),
            highlights: ensureStringArray(item.highlights),
            logo: item.logo ? String(item.logo) : fallbackMatch?.logo || '',
            accent: String(item.accent || '#3B82F6'),
          };
        })
    : [];

export function sanitizePortfolioContent(
  raw: any,
  options: { fallbackOnEmpty?: boolean } = { fallbackOnEmpty: true }
): PortfolioContent {
  const { fallbackOnEmpty = true } = options;

  const projects = sanitizeProjects(raw?.projects);
  const achievements = sanitizeAchievements(raw?.achievements);
  const certificates = sanitizeCertificates(raw?.certificates);
  const education = sanitizeEducation(raw?.education);
  const experience = sanitizeExperience(raw?.experience, fallbackOnEmpty);
  const blogs = Array.isArray(raw?.blogs) ? (raw.blogs as BlogData[]) : BLOGS;

  const pickList = <T,>(list: T[], fallbackList: T[]): T[] => {
    if (!Array.isArray(list)) return fallbackList;
    if (fallbackOnEmpty && list.length === 0) return fallbackList;
    return list;
  };

  const rawProfile = raw?.profile && typeof raw.profile === 'object' ? raw.profile : {};

  return {
    projects: Array.isArray(raw?.projects) ? pickList(projects, PROJECTS) : PROJECTS,
    achievements: Array.isArray(raw?.achievements) ? pickList(achievements, ACHIEVEMENTS) : ACHIEVEMENTS,
    certificates: Array.isArray(raw?.certificates) ? pickList(certificates, CERTIFICATES) : CERTIFICATES,
    blogs: pickList(blogs, BLOGS),
    education: Array.isArray(raw?.education) ? pickList(education, EDUCATION) : EDUCATION,
    experience: Array.isArray(raw?.experience) ? pickList(experience, EXPERIENCE) : EXPERIENCE,
    profile: {
      githubUrl: String(rawProfile.githubUrl || fallbackContent.profile.githubUrl),
      githubImage: String(rawProfile.githubImage || fallbackContent.profile.githubImage),
      linkedinUrl: String(rawProfile.linkedinUrl || fallbackContent.profile.linkedinUrl),
      linkedinImage: String(rawProfile.linkedinImage || fallbackContent.profile.linkedinImage),
      email: String(rawProfile.email || fallbackContent.profile.email),
      phone: String(rawProfile.phone || fallbackContent.profile.phone),
    },
  };
}

export class NonJsonApiError extends Error {
  constructor(message = 'API endpoint did not return JSON') {
    super(message);
    this.name = 'NonJsonApiError';
  }
}

export const getAdminToken = () => {
  if (typeof window === 'undefined') return '';
  return window.localStorage.getItem(ADMIN_TOKEN_KEY) || '';
};

export const clearAdminToken = () => {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(ADMIN_TOKEN_KEY);
};

export class AuthError extends Error {
  constructor(message = 'Unauthorized') {
    super(message);
    this.name = 'AuthError';
  }
}

const authHeaders = (): Record<string, string> => {
  const token = getAdminToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export async function loginAdmin(username: string, password: string) {
  const response = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error('Invalid username or password');
  }

  const data = await response.json();
  if (!data.token) throw new Error('Login did not return a token');
  window.localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
  return data.token;
}

export async function getPortfolioContent(
  options: { fallbackOnEmpty?: boolean; timeoutMs?: number; signal?: AbortSignal } = {}
): Promise<PortfolioContent> {
  const { fallbackOnEmpty = true, timeoutMs = 12000, signal: externalSignal } = options;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  const onExternalAbort = () => controller.abort();

  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }

  try {
    const response = await fetch(`${API_BASE}/api/content`, { signal: controller.signal });
    if (!response.ok) throw new Error('Content request failed');

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new NonJsonApiError();
    }

    const content = await response.json();
    return sanitizePortfolioContent(content, { fallbackOnEmpty });
  } finally {
    window.clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}

export type ManagedContentType = 'projects' | 'achievements' | 'certificates' | 'blogs' | 'education' | 'experience';

export async function createContent(type: ManagedContentType, formData: FormData) {
  const response = await fetch(`${API_BASE}/api/${type}`, {
    method: 'POST',
    headers: authHeaders(),
    body: formData,
  });

  if (response.status === 401) {
    throw new AuthError();
  }

  if (!response.ok) {
    throw new Error(`Could not create ${type}`);
  }

  return response.json();
}

export async function updateContent(type: ManagedContentType, id: string, formData: FormData) {
  const response = await fetch(`${API_BASE}/api/${type}/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: formData,
  });

  if (response.status === 401) {
    throw new AuthError();
  }

  if (!response.ok) {
    throw new Error(`Could not update ${type}`);
  }

  return response.json();
}

export async function deleteContent(type: ManagedContentType, id: string) {
  const response = await fetch(`${API_BASE}/api/${type}/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });

  if (response.status === 401) {
    throw new AuthError();
  }

  if (!response.ok) {
    throw new Error(`Could not delete ${type}`);
  }

  return response.json();
}

export async function reorderContent(type: ManagedContentType, ids: string[]) {
  const response = await fetch(`${API_BASE}/api/${type}/reorder`, {
    method: 'PATCH',
    headers: { ...authHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ ids }),
  });

  if (response.status === 401) throw new AuthError();
  if (!response.ok) throw new Error(`Could not reorder ${type}`);
  return response.json();
}

export async function updateProfile(formData: FormData) {
  const response = await fetch(`${API_BASE}/api/profile`, {
    method: 'PUT',
    headers: authHeaders(),
    body: formData,
  });

  if (response.status === 401) throw new AuthError();
  if (!response.ok) throw new Error('Could not update profile');
  return response.json();
}
