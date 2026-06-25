import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";

type Props = {
  label: string;
  icon: LucideIcon;
  value: number;
  suffix?: string;
};

export function MetricCard({ label, icon: Icon, value, suffix = "" }: Props) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const timer = window.setInterval(() => {
      frame += 1;
      setCount((prev) => {
        const step = Math.max(1, Math.ceil(value / 24));
        const next = prev + step;
        if (next >= value || frame > 30) {
          window.clearInterval(timer);
          return value;
        }
        return next;
      });
    }, 25);
    return () => window.clearInterval(timer);
  }, [value]);

  return (
    <motion.article whileHover={{ y: -4, scale: 1.01 }} className="glass-card text-center md:text-left">
      <Icon className="mx-auto h-7 w-7 text-emeraldSoft-600 md:mx-0" />
      <p className="mt-3 text-4xl font-extrabold text-trustBlue-900">
        {count}
        {suffix}
      </p>
      <p className="mt-1 text-sm font-medium text-slate-700">{label}</p>
    </motion.article>
  );
}
