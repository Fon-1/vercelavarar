import { routing } from "@/libs/I18nRouting";

export const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL;
  }

  if (
    process.env.VERCEL_ENV === "production" &&
    process.env.VERCEL_PROJECT_PRODUCTION_URL
  ) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
};

export const getI18nPath = (url: string, locale: string) => {
  if (locale === routing.defaultLocale) {
    return url;
  }

  return `/${locale}${url}`;
};

export const isServer = () => {
  return typeof window === "undefined";
};

/**
 * Convert YouTube URL to embed format for Fancybox
 * Supports various YouTube URL formats including live streams
 */
export const convertYouTubeToEmbed = (url: string): string => {
  if (!url || (!url.includes("youtube.com") && !url.includes("youtu.be"))) {
    return url;
  }

  let videoId = "";

  try {
    // Handle live stream URLs: https://www.youtube.com/live/VIDEO_ID
    if (url.includes("/live/")) {
      const match = url.match(/\/live\/([\w-]+)/);
      if (match?.[1]) {
        videoId = match[1];
      }
    } else if (url.includes("watch?v=")) {
      // Handle watch URLs: https://www.youtube.com/watch?v=VIDEO_ID
      const match = url.match(/watch\?v=([\w-]+)/);
      if (match?.[1]) {
        videoId = match[1];
      }
    } else if (url.includes("youtu.be/")) {
      // Handle youtu.be URLs: https://youtu.be/VIDEO_ID
      const match = url.match(/youtu\.be\/([\w-]+)/);
      if (match?.[1]) {
        videoId = match[1];
      }
    } else if (url.includes("/embed/")) {
      // Handle embed URLs (already in correct format)
      return url;
    }

    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
  } catch (error) {
    console.error("Error converting YouTube URL:", error);
  }

  return url;
};
