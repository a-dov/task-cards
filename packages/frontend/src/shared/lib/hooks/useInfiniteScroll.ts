import { useEffect, useRef, useState } from "react";

export type UseInfiniteScrollOptions = {
  enabled: boolean;
  onLoadMore: () => void;
  rootMargin?: string;
};

export const useInfiniteScroll = ({
  enabled,
  onLoadMore,
  rootMargin = "600px",
}: UseInfiniteScrollOptions) => {
  const [target, setTarget] = useState<Element | null>(null);
  const onLoadMoreRef = useRef(onLoadMore);

  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    if (!enabled || !target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        onLoadMoreRef.current();
      },
      {
        root: null,
        rootMargin,
        threshold: 0,
      },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [enabled, rootMargin, target]);

  return {
    setTarget,
  };
};
