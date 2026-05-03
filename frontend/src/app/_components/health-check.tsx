'use client';

import { useCallback, useEffect, useState } from 'react';
import { RefreshCwIcon } from 'lucide-react';
import { buildApiUrl } from '@/lib/api';
import { cn } from '@/lib/utils';

type HealthState = 'checking' | 'online' | 'offline';

export function HealthCheck() {
  const [state, setState] = useState<HealthState>('checking');

  const requestHealth = useCallback(async (): Promise<HealthState> => {
    try {
      const response = await fetch(buildApiUrl('/api/health/'), {
        cache: 'no-store',
      });

      return response.ok ? 'online' : 'offline';
    } catch {
      return 'offline';
    }
  }, []);

  const checkHealth = useCallback(async () => {
    setState('checking');
    setState(await requestHealth());
  }, [requestHealth]);

  useEffect(() => {
    let active = true;

    void requestHealth().then((nextState) => {
      if (active) {
        setState(nextState);
      }
    });

    return () => {
      active = false;
    };
  }, [requestHealth]);

  const label =
    state === 'online'
      ? 'API online'
      : state === 'offline'
        ? 'API offline'
        : 'API checking';

  return (
    <div className="flex items-center gap-2 rounded-lg border bg-card px-2 py-1.5 text-sm text-card-foreground">
      <span
        className={cn(
          'size-2 rounded-full',
          state === 'online' && 'bg-emerald-500',
          state === 'offline' && 'bg-destructive',
          state === 'checking' && 'bg-muted-foreground'
        )}
      />
      <span className="min-w-20 text-muted-foreground">{label}</span>
      <button
        type="button"
        onClick={checkHealth}
        className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
        aria-label="Refresh API health"
      >
        <RefreshCwIcon className="size-4" />
      </button>
    </div>
  );
}
