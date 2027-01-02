'use client';

import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';

interface NetworkInformationLike {
  effectiveType?: string;
  downlink?: number;
  rtt?: number;
}

interface NavigatorWithConnection extends Navigator {
  connection?: NetworkInformationLike;
  mozConnection?: NetworkInformationLike;
  webkitConnection?: NetworkInformationLike;
}

type TestState = 'idle' | 'testing' | 'done' | 'error';

function getBrowserConnection(): NetworkInformationLike | undefined {
  if (typeof navigator === 'undefined') return undefined;
  const nav = navigator as NavigatorWithConnection;
  return nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
}

function formatEffectiveType(type?: string): string {
  if (!type) return 'Online';
  return type.toUpperCase();
}

export function NetworkDiagnostics() {
  const [status, setStatus] = useState<TestState>('idle');
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [speedMbps, setSpeedMbps] = useState<number | null>(null);
  const [connectionLabel, setConnectionLabel] = useState<string>('Checking...');
  const [connectionHint, setConnectionHint] = useState<string>(
    'Detecting visitor link'
  );
  const [lastError, setLastError] = useState<string | null>(null);

  const runDiagnostics = useCallback(async () => {
    setStatus('testing');
    setLastError(null);

    const conn = getBrowserConnection();
    const online = typeof navigator === 'undefined' ? true : navigator.onLine;

    if (!online) {
      setLatencyMs(null);
      setSpeedMbps(null);
      setConnectionLabel('Offline');
      setConnectionHint('No active internet connection');
      setStatus('error');
      setLastError('Device appears offline.');
      return;
    }

    try {
      // Resolve static probe base path safely for both root domains and GitHub Pages subpaths
      const basePath =
        typeof window !== 'undefined'
          ? window.location.pathname.replace(/\/analytics\/?$/, '')
          : '';

      // 1. Measure real RTT latency against static ping.txt (3 samples, take minimum)
      const samples: number[] = [];
      for (let i = 0; i < 3; i += 1) {
        const start = performance.now();
        const res = await fetch(`${basePath}/probe/ping.txt?t=${Date.now()}-${i}`, {
          cache: 'no-store',
        });
        if (!res.ok) throw new Error('Ping failed');
        await res.text();
        samples.push(performance.now() - start);
      }
      const bestLatency = Math.round(Math.min(...samples));
      setLatencyMs(bestLatency);

      // 2. Measure real download throughput against static 256 KiB binary payload
      const dlStart = performance.now();
      const dlRes = await fetch(`${basePath}/probe/speedtest.bin?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (!dlRes.ok) throw new Error('Speed test failed');
      const buffer = await dlRes.arrayBuffer();
      const elapsedSeconds = Math.max(
        (performance.now() - dlStart) / 1000,
        0.001
      );
      const bitsLoaded = buffer.byteLength * 8;
      const mbps = Number((bitsLoaded / elapsedSeconds / 1_000_000).toFixed(2));
      setSpeedMbps(mbps);

      // 3. Read optional browser Network Information API metadata
      const connType = conn?.effectiveType;
      setConnectionLabel(formatEffectiveType(connType));
      if (conn?.downlink) {
        setConnectionHint(
          `Browser est. ${conn.downlink} Mbps${conn.rtt ? ` · ${conn.rtt} ms RTT` : ''}`
        );
      } else {
        setConnectionHint('Live browser check complete');
      }

      setStatus('done');
    } catch {
      setStatus('error');
      setLastError('Could not complete check. Try again.');
      setConnectionLabel(formatEffectiveType(conn?.effectiveType));
      setConnectionHint('Measurement interrupted');
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void runDiagnostics();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [runDiagnostics]);

  return (
    <section
      aria-label="Visitor network latency and speed check"
      className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md"
    >
      {/* Latency Card */}
      <div className="p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low flex flex-col gap-gutter-xs">
        <span className="font-body text-label-sm text-dark-on-surface-variant uppercase">
          Latency (Ping)
        </span>
        <span className="font-display font-bold text-display-md-mobile text-dark-primary tabular-nums">
          {status === 'testing' && latencyMs === null
            ? '...'
            : latencyMs !== null
              ? `${latencyMs} ms`
              : 'N/A'}
        </span>
        <span className="font-body text-body-md text-dark-on-surface-variant">
          {status === 'testing'
            ? 'Measuring round-trip time'
            : lastError
              ? lastError
              : 'Best of 3 requests to this site'}
        </span>
      </div>

      {/* Download Speed Card */}
      <div className="p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low flex flex-col gap-gutter-xs">
        <span className="font-body text-label-sm text-dark-on-surface-variant uppercase">
          Network Speed
        </span>
        <span className="font-display font-bold text-display-md-mobile text-dark-secondary tabular-nums">
          {status === 'testing' && speedMbps === null
            ? '...'
            : speedMbps !== null
              ? `${speedMbps} Mbps`
              : 'N/A'}
        </span>
        <span className="font-body text-body-md text-dark-on-surface-variant">
          {status === 'testing'
            ? 'Running 256 KB download test'
            : 'Estimated throughput to this site'}
        </span>
      </div>

      {/* Connection / Re-test Card */}
      <div className="p-gutter-lg rounded-md border border-arcade-frame/60 border-t-2 border-t-spidey-red bg-dark-surface-container-low flex flex-col justify-between gap-gutter-xs">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-body text-label-sm text-dark-on-surface-variant uppercase">
              Connection
            </span>
            <button
              type="button"
              onClick={() => void runDiagnostics()}
              disabled={status === 'testing'}
              className="inline-flex items-center gap-gutter-xs font-label font-bold text-label-sm text-dark-primary hover:text-dark-secondary whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-sm"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 shrink-0 ${
                  status === 'testing' ? 'animate-spin' : ''
                }`}
                aria-hidden="true"
              />
              <span>{status === 'testing' ? 'Testing' : 'Retest'}</span>
            </button>
          </div>
          <span className="font-display font-bold text-display-md-mobile text-dark-primary tabular-nums">
            {connectionLabel}
          </span>
        </div>
        <span className="font-body text-body-md text-dark-on-surface-variant">
          {connectionHint}
        </span>
      </div>
    </section>
  );
}
