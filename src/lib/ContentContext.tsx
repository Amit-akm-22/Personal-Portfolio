import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  getPortfolioContent,
  fallbackContent,
  PortfolioContent,
  NonJsonApiError,
  sanitizePortfolioContent,
} from './api';

const CACHE_KEY = 'portfolio_content_cache_v5';
const DATA_FINGERPRINT = [
  fallbackContent.projects.length,
  fallbackContent.projects[0]?.id || '',
  fallbackContent.achievements.length,
  fallbackContent.certificates.length,
  fallbackContent.experience.length,
  fallbackContent.profile.githubImage,
  fallbackContent.profile.linkedinImage,
].join('|');

interface ContentContextValue {
  content: PortfolioContent;
  loading: boolean;
}

const getInitialContent = (): PortfolioContent => {
  if (typeof window === 'undefined') return fallbackContent;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.fingerprint === DATA_FINGERPRINT && parsed?.data) {
        return sanitizePortfolioContent(parsed.data, { fallbackOnEmpty: true });
      }
    }
  } catch {
    // ignore corrupted localStorage data
  }
  return fallbackContent;
};

const ContentContext = createContext<ContentContextValue>({
  content: fallbackContent,
  loading: true,
});

/**
 * Fetch with automatic retry/backoff for Render cold-start delays (~50s).
 * Stops immediately if the endpoint returns HTML instead of JSON.
 */
async function fetchWithRetry(maxAttempts = 5, baseDelayMs = 2000): Promise<PortfolioContent | null> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const content = await getPortfolioContent({ fallbackOnEmpty: true, timeoutMs: 12000 });
      return content;
    } catch (error) {
      if (error instanceof NonJsonApiError) {
        return null;
      }
      if (attempt === maxAttempts) return null;
      await new Promise((r) => setTimeout(r, baseDelayMs * attempt));
    }
  }
  return null;
}

export const ContentProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContent] = useState<PortfolioContent>(getInitialContent);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetchWithRetry()
      .then((data) => {
        if (!cancelled && data) {
          setContent(data);
          try {
            window.localStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ fingerprint: DATA_FINGERPRINT, data })
            );
          } catch {
            // ignore localStorage quota errors
          }
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ContentContext.Provider value={{ content, loading }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => useContext(ContentContext);
