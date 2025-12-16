import React from "react";
import { motion } from "framer-motion";

const metrics = [
  {
    label: "Temps moyen d attribution d une mission",
    value: "12 min",
    trend: "+32 %",
    tone: "text-emerald-300",
  },
  {
    label: "Taux de missions complétées",
    value: "98 %",
    trend: "+8 pts",
    tone: "text-emerald-300",
  },
  {
    label: "Gain de temps administratif par site",
    value: "6 h / semaine",
    trend: "-65 %",
    tone: "text-cyan-300",
  },
];

const MetricsSection: React.FC = () => {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-slate-900 via-slate-950/0 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900/90 p-5 ring-1 ring-slate-800/80 sm:p-6 lg:p-7">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
                Indicateurs de performance
              </p>
              <h2 className="text-balance text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
                Une vision instantanée de la performance
                <br className="hidden sm:block" /> de votre marketplace.
              </h2>
            </div>
            <p className="max-w-md text-xs text-slate-300 sm:text-[13px]">
              Ces chiffres sont purement illustratifs mais reflètent l ambition de
              la plateforme : transformer la relation entre restaurants,
              freelances et finance.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: 0.1 * index, ease: "easeOut" }}
                className="rounded-2xl bg-slate-950/70 p-4 ring-1 ring-slate-800"
              >
                <p className="text-[11px] font-medium text-slate-300 sm:text-xs">
                  {metric.label}
                </p>
                <div className="mt-2 flex items-end justify-between">
                  <p className={`text-2xl font-semibold sm:text-3xl ${metric.tone}`}>
                    {metric.value}
                  </p>
                  <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] text-emerald-300 ring-1 ring-emerald-400/50">
                    {metric.trend}
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-900">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: ["82%", "96%", "74%"][index] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 * index, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;

