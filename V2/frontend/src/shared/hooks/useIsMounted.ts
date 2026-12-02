"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// True only after hydration: lets client-only values render without a server mismatch.
export function useIsMounted(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
