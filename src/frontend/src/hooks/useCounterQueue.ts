import { useRef, useCallback, useEffect } from 'react';

interface CounterQueueOptions {
  onFlush: (count: number) => Promise<void>;
  flushInterval?: number;
}

export function useCounterQueue({ onFlush, flushInterval = 300 }: CounterQueueOptions) {
  const queueRef = useRef<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isFlushingRef = useRef<boolean>(false);

  const flush = useCallback(async () => {
    if (isFlushingRef.current || queueRef.current === 0) return;

    const countToFlush = queueRef.current;
    queueRef.current = 0;
    isFlushingRef.current = true;

    try {
      await onFlush(countToFlush);
    } catch (error) {
      // Re-add failed counts back to queue
      queueRef.current += countToFlush;
      throw error;
    } finally {
      isFlushingRef.current = false;
    }
  }, [onFlush]);

  const enqueue = useCallback(() => {
    queueRef.current += 1;

    // Clear existing timer
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Set new timer to flush after interval
    timerRef.current = setTimeout(() => {
      flush();
    }, flushInterval);
  }, [flush, flushInterval]);

  const forceFlush = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    return flush();
  }, [flush]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      // Attempt to flush remaining counts on unmount
      if (queueRef.current > 0) {
        flush();
      }
    };
  }, [flush]);

  return {
    enqueue,
    forceFlush,
    getPendingCount: () => queueRef.current,
  };
}
