'use client';

import { useEffect, useState } from 'react';

interface ClientWrapperProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * ClientWrapper component to handle hydration mismatches caused by browser extensions
 * that modify DOM attributes (like bis_skin_checked, browser extension IDs, etc.)
 */
export const ClientWrapper: React.FC<ClientWrapperProps> = ({ 
  children, 
  className 
}) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // During SSR, render without any potential browser extension attributes
    return <div className={className}>{children}</div>;
  }

  // On client, render normally and let browser extensions add their attributes
  return (
    <div className={className} suppressHydrationWarning={true}>
      {children}
    </div>
  );
};
