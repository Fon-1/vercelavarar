# Hydration Error Fix Documentation

## Problem Description

The application was experiencing React hydration errors caused by browser extensions that modify DOM attributes. The error message showed:

```
A tree hydrated but some attributes of the server rendered HTML didn't match the client properties.
```

## Root Cause

Browser extensions (like ad blockers, password managers, accessibility tools) inject attributes into DOM elements:
- `bis_skin_checked="1"` 
- `bis_register="..."` 
- `__processed_...="true"`
- Other extension-specific attributes

These attributes are:
1. **Not present** during server-side rendering (SSR)
2. **Added by extensions** after the page loads on the client
3. **Cause hydration mismatches** when React tries to reconcile the server and client DOM

## Solution Implemented

### 1. ClientWrapper Component (`src/components/ClientWrapper.tsx`)

Created a wrapper component that:
- Renders a clean div during SSR
- Uses `suppressHydrationWarning={true}` on the client side
- Prevents hydration warnings for browser extension attributes

```tsx
'use client';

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
```

### 2. Layout Integration

Wrapped the main application sections in the ClientWrapper:

```tsx
// src/app/[locale]/(public)/layout.tsx
return (
  <ClientWrapper>
    <BannerSection />
    <StorySection />
    <OverviewSection />
    <IntroductionSection />
    <UtilytySection />
    <InvestorSection />
    <SloganSection />
    <PartnerSection />
    {props.children}
  </ClientWrapper>
);
```

### 3. Utility Functions (`src/utils/HydrationUtils.ts`)

Created helper utilities for handling client-side operations safely:

```tsx
export const isClient = () => typeof window !== 'undefined';
export const clientOnly = <T>(fn: () => T, fallback?: T): T | undefined => {
  if (isClient()) {
    return fn();
  }
  return fallback;
};
```

## Best Practices Followed

1. **Targeted Solution**: Only suppress hydration warnings where necessary
2. **Client-Side Detection**: Use proper client-side detection patterns
3. **Minimal Performance Impact**: Solution doesn't affect SSR performance
4. **Maintainable Code**: Clear separation of concerns with dedicated components

## Common Browser Extension Attributes

The following attributes are commonly injected by browser extensions:
- `bis_skin_checked` - Bitdefender extension
- `bis_register` - Bitdefender extension
- `data-new-gr-c-s-check-loaded` - Grammarly
- `data-gr-ext-installed` - Grammarly
- `data-adblock-key` - Ad blockers
- `data-1p-ignore` - 1Password
- `data-darkreader-mode` - Dark Reader

## Testing

To verify the fix works:
1. Open the application in a browser with extensions installed
2. Check the browser console for hydration errors
3. The errors should no longer appear

## Alternative Solutions Considered

1. **Global suppressHydrationWarning**: Too broad, could hide real issues
2. **Individual component wrapping**: More granular but requires more changes
3. **CSS-in-JS solutions**: Would require major refactoring

The chosen solution provides the right balance of effectiveness and maintainability.
