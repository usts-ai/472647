import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    role: "Directrice des opérations · Groupe de restaurants",
    quote:
      "LES TALENTS nous donne enfin une vision claire des missions freelances, de leur suivi opérationnel jusqu au paiement final. Tout est aligné avec nos équipes finance.",
    name: "Camille, Paris",
  },
  {
    role: "Freelance · Chef de rang & bar",
    quote:
      "Je choisis mes missions, je connais le montant qui sera versé et la date de paiement. C est transparent, clair, et les équipes sur place sont préparées à mon arrivée.",
    name: "Nicolas, Lyon",
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_0%,rgba(0,201,255,0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Expériences sur le terrain
            </p>
            <h2 className="text-balance text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
              Pensé autant pour le restaurant
              <br className="hidden sm:block" /> que pour le freelance.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300 sm:text-[15px]">
            La plateforme LES TALENTS a vocation à réconcilier les enjeux de
            staffing, d expérience client et de pilotage financier sur une même
            interface.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.12 * index, ease: "easeOut" }}
              className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-950/80 p-5"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(148,163,184,0.45),transparent_55%)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-300">
                {testimonial.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-100 sm:text-[15px]">
                {testimonial.quote}
              </p>
              <p className="mt-4 text-xs font-medium text-slate-400">
                {testimonial.name}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

