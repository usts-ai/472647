import React from "react";
import { motion } from "framer-motion";

const navItems = [
  "Fonctionnalités",
  "Stripe Connect",
  "Pour les restaurants",
  "Pour les freelances",
  "Contact",
];

const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="sticky top-0 z-40 backdrop-blur-xl bg-slate-900/70 border-b border-white/10"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] shadow-lg shadow-cyan-500/40" />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-[0.18em] text-cyan-300 uppercase">
              Les Talents
            </span>
            <span className="text-xs text-slate-300">
              Marketplace Stripe Connect
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
          {navItems.map((item) => (
            <motion.button
              key={item}
              whileHover={{ y: -2, color: "#92FE9D" }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="relative inline-flex items-center gap-1"
            >
              <span>{item}</span>
              <span className="h-[2px] w-0 rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] transition-all duration-200 group-hover:w-5" />
            </motion.button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="hidden rounded-full border border-slate-500/60 px-3 py-1.5 text-xs font-medium text-slate-100 hover:border-cyan-400/80 hover:text-cyan-200 sm:inline-flex"
          >
            Démo administrateur
          </motion.button>
          <motion.button
            whileHover={{ y: -1, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-4 py-1.5 text-xs font-semibold text-slate-900 shadow-lg shadow-cyan-500/40 sm:text-sm"
          >
            Lancer la démo
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;

