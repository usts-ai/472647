import React from "react";
import { motion } from "framer-motion";

const CTASection: React.FC = () => {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(0,201,255,0.2),transparent_55%)]" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="overflow-hidden rounded-3xl border border-cyan-500/40 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-5 py-8 shadow-[0_24px_90px_rgba(8,47,73,0.95)] sm:px-8 sm:py-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
            Prêt à orchestrer vos missions freelances ?
          </p>
          <h2 className="mt-4 text-balance text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
            Imaginez votre prochaine itération de marketplace
            <br className="hidden sm:block" /> LES TALENTS, propulsée par Stripe
            Connect.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-[15px]">
            Cette interface est une démo visuelle. Elle a pour but d illustrer
            l expérience que pourraient vivre vos équipes, vos freelances et
            vos clients dès la première connexion.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <motion.button
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-7 py-2.5 text-sm font-semibold text-slate-900 shadow-xl shadow-cyan-500/40 sm:px-8 sm:py-3"
            >
              Lancer la visite guidée
            </motion.button>
            <motion.button
              whileHover={{ y: -2, borderColor: "rgba(148,163,184,0.9)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-full border border-slate-600/80 bg-slate-950/70 px-6 py-2.5 text-sm font-medium text-slate-100 hover:bg-slate-950 sm:px-7 sm:py-3"
            >
              Télécharger le dossier technique
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

