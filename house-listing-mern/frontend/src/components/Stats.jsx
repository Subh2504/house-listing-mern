
import { useEffect, useRef, useState } from "react";
import {
  Building2,
  MapPin,
  KeyRound,
  House,
  Sparkles,
  RefreshCw,
} from "lucide-react";

import { getPropertyStats } from "../api/propertyApi";

// Animated number counter
function AnimatedCounter({ value, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(value);
      return;
    }

    let frame;
    const duration = 1200;
    const start = performance.now();

    const animate = (now) => {
      const progress = Math.min(
        (now - start) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [value, active]);

  return (
    <span>
      {count.toLocaleString("en-IN")}
    </span>
  );
}

export default function Stats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [visible, setVisible] = useState(false);

  const sectionRef = useRef(null);

  // Fetch actual statistics from backend
  const loadStats = async () => {
    try {
      setLoading(true);
      setError(false);

      const data = await getPropertyStats();

      setStats(data);
    } catch (err) {
      console.error("Failed to load statistics:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  // Start animation when section becomes visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const items = [
    {
      label: "Listed Properties",
      value: stats?.totalProperties ?? 0,
      icon: Building2,
    },
    {
      label: "Cities Covered",
      value: stats?.totalCities ?? 0,
      icon: MapPin,
    },
    {
      label: "Properties for Sale",
      value: stats?.propertiesForSale ?? 0,
      icon: KeyRound,
    },
    {
      label: "Properties for Rent",
      value: stats?.propertiesForRent ?? 0,
      icon: House,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B3536] py-20 text-white md:py-28"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#D4AF77]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/30 bg-white/5 px-5 py-2">
            <Sparkles
              size={16}
              className="text-[#D4AF77]"
            />

            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4AF77]">
              The HouseConnect Network
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Growing together.
            <span className="mt-2 block text-[#D4AF77]">
              Connecting better.
            </span>
          </h2>

          <p className="mt-6 text-base leading-relaxed text-white/65 md:text-lg">
            Real properties. Real opportunities.
            Endless possibilities.
          </p>

        </div>

        {/* Error state */}
        {error ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center">

            <p className="mb-5 text-white/70">
              Property statistics are temporarily unavailable.
            </p>

            <button
              onClick={loadStats}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF77]/40 px-5 py-3 text-[#D4AF77] transition-colors hover:bg-white/10"
            >
              <RefreshCw size={16} />
              Try Again
            </button>

          </div>
        ) : (

          /* Statistics grid */
          <div className="grid grid-cols-2 divide-white/10 border-y border-white/10 md:grid-cols-4 md:divide-x">

            {items.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="group flex flex-col items-center px-3 py-10 text-center"
                >

                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF77]/20 bg-white/5 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#D4AF77] group-hover:text-[#0B3536] text-[#D4AF77]">

                    <Icon
                      size={28}
                      strokeWidth={1.6}
                    />

                  </div>

                  {loading ? (
                    <div className="mb-3 h-12 w-20 animate-pulse rounded-lg bg-white/10" />
                  ) : (
                    <div className="mb-3 text-4xl font-bold tracking-tight tabular-nums md:text-5xl">

                      <AnimatedCounter
                        value={item.value}
                        active={visible}
                      />

                    </div>
                  )}

                  <p className="text-sm font-medium text-white/65 md:text-base">
                    {item.label}
                  </p>

                </div>
              );
            })}

          </div>
        )}

        {/* Data source indicator */}
        {!loading && !error && (
          <div className="mt-10 flex items-center justify-center gap-3">

            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            <span className="text-xs tracking-wide text-white/50">
              Powered by live property data
            </span>

          </div>
        )}

      </div>
    </section>
  );
}
