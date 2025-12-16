import React from "react";
import { motion } from "framer-motion";

const TrustStrip: React.FC = () => {
  const brands = [
    "Groupes de restauration",
    "Dark kitchens",
    "Hôtels & rooftops",
    "Traiteurs événementiels",
    "Bars à cocktails",
  ];

  return (
    <section className="relative border-y border-white/5 bg-slate-950/40">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00C9FF]/10 via-transparent to-[#92FE9D]/10" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-slate-400 sm:text-[11px]">
          Pensé pour les équipes exigeantes
        </p>
        <div className="flex overflow-hidden">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-50%" }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex min-w-full gap-4 sm:gap-8"
          >
            {[...brands, ...brands].map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="whitespace-nowrap rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-xs text-slate-200 sm:px-4 sm:py-1.5 sm:text-sm"
              >
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;

