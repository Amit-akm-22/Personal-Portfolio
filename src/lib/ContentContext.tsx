import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { getPortfolioContent, fallbackContent, PortfolioContent } from './api';

const CACHE_KEY = 'portfolio_content_cache_v2';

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
      if (
        parsed &&
        Array.isArray(parsed.achievements) &&
        parsed.achievements.length >= 2 &&
        parsed.profile?.githubImage &&
        parsed.profile?.linkedinImage
      ) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return fallbackContent;
};

const ContentContext = createContext<ContentContextValue>({
  content: fallbackContent,
  loading: false,
});

/**
 * Fetch with automatic retry/backoff for Render cold-start delays (~50s).
 * Tries up to 5 times before giving up and keeping current content.
 */
async function fetchWithRetry(maxAttempts = 5, baseDelayMs = 2000): Promise<PortfolioContent | null> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const content = await getPortfolioContent();
      return content;
    } catch {
      if (attempt === maxAttempts) return null;
      await new Promise((r) => setTimeout(r, baseDelayMs * attempt));
    }
  }
  return null;
}

export const ContentProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContent] = useState<PortfolioContent>(getInitialContent);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetchWithRetry().then((data) => {
      if (!cancelled && data) {
        setContent(data);
        try {
          window.localStorage.setItem(CACHE_KEY, JSON.stringify(data));
        } catch {
          // ignore localStorage quota errors
        }
      }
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
