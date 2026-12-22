'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api-client';
import './visitor-counter.css';

const COUNTED_KEY = 'bc-visit-counted';

let request: Promise<{ count: number }> | null = null;

/** Counts each browser session once; later loads only read the total. */
function loadCount() {
  request ??= (async () => {
    if (sessionStorage.getItem(COUNTED_KEY)) return api.getVisits();
    const result = await api.recordVisit();
    sessionStorage.setItem(COUNTED_KEY, '1');
    return result;
  })();
  return request;
}

/** Small badge in the bottom-right corner. Hidden if the API can't be reached. */
export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    loadCount()
      .then((result) => setCount(result.count))
      .catch((err) => console.warn('Visitor count unavailable:', err));
  }, []);

  if (count === null) return null;

  return (
    <div className="visitor-counter">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      <strong>{count.toLocaleString('en-US')}</strong>
      <span>{count === 1 ? 'visit' : 'visits'}</span>
    </div>
  );
}
