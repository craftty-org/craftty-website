import { useEffect, useMemo, useState } from 'react';
import { CountdownDisplay } from './components/CountdownDisplay';
import {
  STORAGE_TARGET_KEY,
  computeRemainingParts,
  resolveLaunchTarget,
} from './utils/countdown';

function readInitialTargetTimestamp(): number {
  if (typeof window === 'undefined') {
    return Date.now();
  }

  const now = Date.now();
  const params = new URLSearchParams(window.location.search);
  const daysParam = params.get('days');
  const overrideDays = daysParam !== null ? Number(daysParam) : null;

  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(STORAGE_TARGET_KEY);
  } catch {
    stored = null;
  }

  const resolved = resolveLaunchTarget(stored, now, overrideDays);

  if (overrideDays === null) {
    try {
      window.localStorage.setItem(STORAGE_TARGET_KEY, String(resolved));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  return resolved;
}

export default function App() {
  const [targetMs] = useState<number>(() => readInitialTargetTimestamp());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdown = useMemo(() => computeRemainingParts(targetMs, nowMs), [targetMs, nowMs]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#090B0E] text-[#E6EDF3]">
      <main className="flex-1 mx-auto w-full max-w-3xl px-6 sm:px-8 flex flex-col justify-center py-16 sm:py-24">
        <section className="flex flex-col gap-10">
          <h1
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-[#E6EDF3]"
            style={{ textWrap: 'balance' }}
          >
            We're on a mission to create modern, bleeding edge terminal apps
            <span className="terminal-cursor ml-2" aria-hidden="true" />
          </h1>

          <CountdownDisplay countdown={countdown} />
        </section>
      </main>

      <footer className="border-t border-[#1E242E] py-8">
        <div className="mx-auto max-w-3xl px-6 sm:px-8 flex items-center justify-between text-xs text-[#8B949E]">
          <span>© 2026 craffty.org</span>
        </div>
      </footer>
    </div>
  );
}
