import { routing } from '@/libs/I18nRouting';

export const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL;
  }

  if (
    process.env.VERCEL_ENV === 'production'
    && process.env.VERCEL_PROJECT_PRODUCTION_URL
  ) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return 'http://localhost:3000';
};

export const getI18nPath = (url: string, locale: string) => {
  if (locale === routing.defaultLocale) {
    return url;
  }

  return `/${locale}${url}`;
};

export const isServer = () => {
  return typeof window === 'undefined';
};

/**
 * Convert YouTube URL to embed format for Fancybox
 * Supports various YouTube URL formats including live streams
 */
export const convertYouTubeToEmbed = (url: string): string => {
  if (!url || !url.includes('youtube.com') && !url.includes('youtu.be')) {
    return url;
  }

  let videoId = '';

  try {
    // Handle live stream URLs: https://www.youtube.com/live/VIDEO_ID
    if (url.includes('/live/')) {
      const match = url.match(/\/live\/([a-zA-Z0-9_-]+)/);
      if (match) {
        videoId = match[1];
      }
    }
    // Handle watch URLs: https://www.youtube.com/watch?v=VIDEO_ID
    else if (url.includes('watch?v=')) {
      const match = url.match(/watch\?v=([a-zA-Z0-9_-]+)/);
      if (match) {
        videoId = match[1];
      }
    }
    // Handle youtu.be URLs: https://youtu.be/VIDEO_ID
    else if (url.includes('youtu.be/')) {
      const match = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
      if (match) {
        videoId = match[1];
      }
    }
    // Handle embed URLs (already in correct format)
    else if (url.includes('/embed/')) {
      return url;
    }

    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
  } catch (error) {
    console.error('Error converting YouTube URL:', error);
  }

  return url;
};