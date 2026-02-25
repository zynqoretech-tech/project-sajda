'use client';

import { useTrackVisitor } from '@/hooks/use-track-visitor';

export function VisitorTracker() {
  useTrackVisitor();
  return null;
}
