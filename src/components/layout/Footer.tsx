import React from "react";
import { motion } from "framer-motion";

const links = [
  "Mentions légales",
  "Politique de confidentialité",
  "CGU",
  "Sécurité & conformité",
];

const social = ["Dribbble", "Behance", "LinkedIn"];

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-[#00C9FF] to-[#92FE9D]" />
            <div className="flex flex-col">
              <span className="text-xs font-semibold tracking-[0.24em] text-cyan-300 uppercase">
                Les Talents
              </span>
              <span className="text-xs text-slate-400">
                Marketplace Stripe Connect pour la restauration
              </span>
            </div>
          </div>
          <p className="max-w-md text-xs text-slate-400 sm:text-sm">
            Une expérience de paiement fluide, des missions sécurisées et une
            interface pensée pour les équipes opérationnelles comme pour les
            freelances.
          </p>
        </div>

        <div className="flex flex-1 flex-col gap-6 text-xs sm:flex-row sm:justify-between sm:text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-slate-200">Ressources</p>
            <div className="flex flex-wrap gap-2">
              {links.map((item) => (
                <motion.button
                  key={item}
                  whileHover={{ x: 2, color: "#92FE9D" }}
                  className="rounded-full border border-transparent px-3 py-1 text-left text-slate-400 hover:border-cyan-500/60 hover:bg-cyan-500/5"
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-slate-200">Suivez le projet</p>
            <div className="flex flex-wrap gap-2">
              {social.map((item) => (
                <motion.button
                  key={item}
                  whileHover={{ scale: 1.05, y: -1 }}
                  className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-300 ring-1 ring-slate-700/80 hover:bg-slate-800 hover:text-cyan-200"
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="border-t border-slate-800/80 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-4 text-[11px] text-slate-500 sm:flex-row sm:justify-between sm:text-xs">
          <span>© {new Date().getFullYear()} LES TALENTS. Tous droits réservés.</span>
          <span className="text-slate-500">
            Design conceptuel dédié à la mise en relation restaurants & freelances.
          </span>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;

