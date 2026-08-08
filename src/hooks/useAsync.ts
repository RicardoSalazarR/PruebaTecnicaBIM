import { useCallback, useEffect, useRef, useState } from 'react';

export type AsyncState<T> =
  | { status: 'idle'; data: null; error: null }
  | { status: 'loading'; data: T | null; error: null }
  | { status: 'success'; data: T; error: null }
  | { status: 'error'; data: null; error: Error };

export type UseAsyncResult<T> = AsyncState<T> & {
  run: () => Promise<void>;
};

const IDLE = { status: 'idle', data: null, error: null } as const;

export function useAsync<T>(
  asyncFn: () => Promise<T>,
  { immediate = true }: { immediate?: boolean } = {},
): UseAsyncResult<T> {
  const [state, setState] = useState<AsyncState<T>>(IDLE);

  const fnRef = useRef(asyncFn);
  fnRef.current = asyncFn;

  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const run = useCallback(async () => {
    setState(prev => ({ status: 'loading', data: prev.data, error: null }));

    try {
      const data = await fnRef.current();
      if (mountedRef.current) {
        setState({ status: 'success', data, error: null });
      }
    } catch (cause) {
      const error = cause instanceof Error ? cause : new Error(String(cause));
      if (mountedRef.current) {
        setState({ status: 'error', data: null, error });
      }
    }
  }, []);

  useEffect(() => {
    if (immediate) {
      run();
    }
  }, [immediate, run]);

  return { ...state, run };
}
