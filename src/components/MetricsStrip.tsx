import { useEffect, useRef, useState } from 'react';
import { METRICS } from '../data/siteData';

export function MetricsStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>(() =>
    METRICS.map((m) => (typeof m.target === 'number' ? m.target : 0))
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || hasAnimated) return;

    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const duration = 900;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Smooth ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCounts(
              METRICS.map((m) => (typeof m.target === 'number' ? Math.round(m.target * eased) : 0))
            );
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      aria-label="At a Glance Metrics"
      className="relative overflow-hidden bg-[#0F172A] py-16 lg:py-20 text-white"
    >
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#FB923C]">At a Glance</p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Accountable delivery you can measure
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300">
            Consistent outcomes across greenfield implementations, system migrations, and ongoing enterprise support.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-slate-800 pt-10 lg:grid-cols-4">
          {METRICS.map((metric, idx) => (
            <div key={metric.label} className="space-y-2">
              <p className="tabular-nums text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {metric.staticValue ? (
                  metric.staticValue
                ) : (
                  <>
                    {counts[idx]}
                    <span className="text-[#EA580C]">{metric.suffix}</span>
                  </>
                )}
              </p>
              <p className="text-base font-semibold text-slate-100">{metric.label}</p>
              <p className="text-sm text-slate-400">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
