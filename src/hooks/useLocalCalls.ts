"use client";

import { useState, useEffect, useCallback } from "react";
import { STORAGE_KEY } from "@/lib/constants";
import { UserCallData } from "@/types/artist";

export function useLocalCalls() {
  const [calls, setCalls] = useState<UserCallData>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setCalls(JSON.parse(stored));
    }
    setIsLoaded(true);
  }, []);

  const toggleCall = useCallback((artistId: string) => {
    setCalls((prev) => {
      const next = { ...prev };
      if (next[artistId]) {
        delete next[artistId];
      } else {
        next[artistId] = true;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const hasCalled = useCallback(
    (artistId: string) => !!calls[artistId],
    [calls]
  );

  return { calls, toggleCall, hasCalled, isLoaded };
}
