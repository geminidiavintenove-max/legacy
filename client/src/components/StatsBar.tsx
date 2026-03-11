/**
 * StatsBar — Legacy Solutions
 * Design: Dark navy bar with animated gold counters
 */

import { useEffect, useRef, useState } from "react";
import { Users, CheckCircle, Clock, Building2 } from "lucide-react";

interface StatItem {
  icon: React.ElementType;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
}

const stats: StatItem[] = [
  { icon: Users, value: 5000, suffix: "+", label: "Clientes Atendidos" },
  { icon: CheckCircle, value: 98, suffix: "%", label: "Taxa de Aprovação" },
  { icon: Clock, value: 24, suffix: "h", prefix: "Até ", label: "Para Liberar" },
  { icon: Building2, value: 12, suffix: "+", label: "Bancos Parceiros" },
];

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

function StatCounter({ stat, start }: { stat: StatItem; start: boolean }) {
  const count = useCountUp(stat.value, 2000, start);
  const Icon = stat.icon;

  return (
    <div className="flex flex-col items-center text-center px-6 py-6 group">
      <div className="w-12 h-12 rounded-full bg-[oklch(0.72_0.12_75/0.15)] flex items-center justify-center mb-3 group-hover:bg-[oklch(0.72_0.12_75/0.25)] transition-colors">
        <Icon size={22} className="text-[oklch(0.72_0.12_75)]" />
      </div>
      <div
        className="text-3xl font-bold text-white mb-1"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {stat.prefix && <span className="text-[oklch(0.72_0.12_75)]">{stat.prefix}</span>}
        <span>{count.toLocaleString("pt-BR")}</span>
        <span className="text-[oklch(0.72_0.12_75)]">{stat.suffix}</span>
      </div>
      <div
        className="text-white/60 text-sm font-medium uppercase tracking-wider"
        style={{ fontFamily: "'Source Sans 3', sans-serif" }}
      >
        {stat.label}
      </div>
    </div>
  );
}

export default function StatsBar() {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-2"
      style={{ background: "oklch(0.15 0.05 255)" }}
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[oklch(0.72_0.12_75)] to-transparent opacity-50" />
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
          {stats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} start={started} />
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[oklch(0.72_0.12_75)] to-transparent opacity-50" />
    </section>
  );
}
