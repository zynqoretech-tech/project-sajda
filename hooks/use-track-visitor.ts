import { useEffect, useRef } from 'react';

interface VisitorMetrics {
  scrollDepth: number;
  clickCount: number;
  sessionDuration: number;
}

export function useTrackVisitor() {
  const metricsRef = useRef<VisitorMetrics>({
    scrollDepth: 0,
    clickCount: 0,
    sessionDuration: 0,
  });

  const visitStartRef = useRef<number>(Date.now());
  const visitorIdRef = useRef<string>('');

  useEffect(() => {
    // Generate or retrieve visitor ID
    const getOrCreateVisitorId = () => {
      const storedId = localStorage.getItem('visitor_id');
      if (storedId) return storedId;

      const newId = `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('visitor_id', newId);
      return newId;
    };

    visitorIdRef.current = getOrCreateVisitorId();

    // Track clicks
    const handleClick = () => {
      metricsRef.current.clickCount++;
    };

    // Track scroll depth
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const scrolled = (window.scrollY / scrollHeight) * 100;
        metricsRef.current.scrollDepth = Math.min(100, Math.max(metricsRef.current.scrollDepth, scrolled));
      }
    };

    // Track session duration
    const updateSessionDuration = () => {
      metricsRef.current.sessionDuration = Math.floor((Date.now() - visitStartRef.current) / 1000);
    };

    const intervalId = setInterval(updateSessionDuration, 5000); // Update every 5 seconds

    // Add event listeners
    document.addEventListener('click', handleClick);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Track visitor on page load
    trackVisitorData();

    // Track visitor on page unload
    const handleBeforeUnload = () => {
      trackVisitorData(true);
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      clearInterval(intervalId);
    };
  }, []);

  const trackVisitorData = async (isFinalTrack = false) => {
    try {
      const visitorData = {
        pageUrl: window.location.href,
        pageTitle: document.title,
        pagePath: window.location.pathname,
        referrer: document.referrer,
        userAgent: navigator.userAgent,
        visitorId: visitorIdRef.current,
        scrollDepth: Math.round(metricsRef.current.scrollDepth),
        clickCount: metricsRef.current.clickCount,
        sessionDuration: metricsRef.current.sessionDuration,
      };

      // Use sendBeacon if available for final track (more reliable on page unload)
      if (isFinalTrack && navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(visitorData)], {
          type: 'application/json',
        });
        navigator.sendBeacon('/api/track-visitor', blob);
      } else {
        // Use fetch for regular tracking
        await fetch('/api/track-visitor', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(visitorData),
          keepalive: isFinalTrack, // Keep connection alive if it's the final track
        });
      }
    } catch (error) {
      console.error('[v0] Visitor tracking error:', error);
    }
  };
}
