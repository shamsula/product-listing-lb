"use client";

import { useEffect, useRef } from "react";

// IntersectionObserver rootMargin only accepts px or %, not rem.
const ROOT_MARGIN = "200px";

type UseInfiniteScrollOptions = {
  enabled: boolean;
  onLoadMore: () => void;
  listLength: number;
};

export const useInfiniteScroll = ({
  enabled,
  onLoadMore,
  listLength,
}: UseInfiniteScrollOptions) => {
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) onLoadMore();
      },
      { rootMargin: ROOT_MARGIN }
    );
    observer.observe(node);
    return () => observer.disconnect();
    // Recreate the observer after each page load so it re-reads the current
    // intersection state. Without this, loading stalls when the sentinel is
    // still visible after a load (short page).
  }, [enabled, onLoadMore, listLength]);

  return sentinelRef;
};