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

function toError(cause: unknown): Error {
  if (cause instanceof Error) {
    return cause;
  }

  if (typeof cause === 'object' && cause !== null) {
    const { name, message } = cause as { name?: unknown; message?: unknown };
    const error = new Error(
      typeof message === 'string' ? message : String(cause),
    );
    if (typeof name === 'string') {
      error.name = name;
    }
    return error;
  }

  return new Error(String(cause));
}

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

  const runIdRef = useRef(0);

  const run = useCallback(async () => {
    const runId = ++runIdRef.current;
    const isCurrent = () => mountedRef.current && runId === runIdRef.current;

    setState(prev => ({ status: 'loading', data: prev.data, error: null }));

    try {
      const data = await fnRef.current();
      if (isCurrent()) {
        setState({ status: 'success', data, error: null });
      }
    } catch (cause) {
      if (isCurrent()) {
        setState({ status: 'error', data: null, error: toError(cause) });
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
