import { useCallback, useEffect, useRef, useState } from 'react';

// Загрузка данных с состояниями loading / error
export function useAsync(fn, deps = []) {
  const [state, set] = useState({ loading: true, data: null, error: null });
  const alive = useRef(true);
  const run = useCallback(() => {
    set((s) => ({ ...s, loading: true, error: null }));
    Promise.resolve().then(fn).then(
      (data) => alive.current && set({ loading: false, data, error: null }),
      (e) => alive.current && set({ loading: false, data: null, error: e.message || String(e) }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => { alive.current = true; run(); return () => { alive.current = false; }; }, [run]);
  return { ...state, reload: run };
}

export function useTitle(t) {
  useEffect(() => { document.title = t ? `${t} — ENG.CORE` : 'ENG.CORE'; }, [t]);
}
