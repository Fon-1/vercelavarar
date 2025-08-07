/* eslint-disable react-hooks-extra/no-direct-set-state-in-use-effect */
/**
 * Utility functions to help with hydration issues
 */

/**
 * Common browser extension attributes that can cause hydration mismatches
 */
// Re-export React for the hook above
import * as React from 'react';

export const BROWSER_EXTENSION_ATTRIBUTES = [
  'bis_skin_checked',
  'bis_register',
  '__processed_a7b67497-7e7f-4208-be2f-d16a8e8a4378__',
  'data-new-gr-c-s-check-loaded',
  'data-gr-ext-installed',
  'data-adblock-key',
  'data-1p-ignore',
  'data-darkreader-mode',
  'data-darkreader-scheme',
] as const;

/**
 * Check if we're running on the client side
 */
export const isClient = () => typeof window !== 'undefined';

/**
 * Safe wrapper for client-side only operations
 */
export const clientOnly = <T>(fn: () => T, fallback?: T): T | undefined => {
  if (isClient()) {
    return fn();
  }
  return fallback;
};

/**
 * Hook to safely handle client-side operations
 */
export const useIsClient = () => {
  const [isClientSide, setIsClientSide] = React.useState(false);

  React.useEffect(() => {
    setIsClientSide(true);
  }, []);

  return isClientSide;
};
