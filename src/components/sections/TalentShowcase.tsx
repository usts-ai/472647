import React from "react";
import { motion } from "framer-motion";

const talents = [
  {
    name: "Lina, cheffe indépendante",
    city: "Paris · 10e",
    image:
      "https://images.pexels.com/photos/3801425/pexels-photo-3801425.jpeg?auto=compress&cs=tinysrgb&w=600",
    tag: "Cuisine créative",
    highlight: "Spécialiste des cartes éphémères pour restaurants gastronomiques.",
  },
  {
    name: "Adam, maître d hôtel",
    city: "Lyon · Presqu île",
    image:
      "https://images.pexels.com/photos/8478055/pexels-photo-8478055.jpeg?auto=compress&cs=tinysrgb&w=600",
    tag: "Service & management de salle",
    highlight:
      "Orchestre des équipes freelances sur des services à fort volume.",
  },
  {
    name: "Maya, cheffe pâtissière",
    city: "Marseille · Vieux-Port",
    image:
      "https://images.pexels.com/photos/3801427/pexels-photo-3801427.jpeg?auto=compress&cs=tinysrgb&w=600",
    tag: "Pâtisserie & événements",
    highlight:
      "Imagine des expériences sucrées pour hôtels, rooftops et traiteurs.",
  },
];

const TalentShowcase: React.FC = () => {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_100%,rgba(146,254,157,0.22),transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Un vivier de freelances d exception
            </p>
            <h2 className="text-balance text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
              Des talents sélectionnés pour
              <br className="hidden sm:block" /> des expériences invitées
              irréprochables.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300 sm:text-[15px]">
            LES TALENTS met en avant des profils opérationnels, créatifs et
            rigoureux, habitués aux rythmes intenses de la restauration
            moderne.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {talents.map((talent, index) => (
            <motion.article
              key={talent.name}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.12 * index, ease: "easeOut" }}
              className="group overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-950/80"
            >
              <div className="relative h-44 overflow-hidden sm:h-48">
                <motion.div
                  initial={{ scale: 1.08 }}
                  whileHover={{ scale: 1.14 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="h-full w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${talent.image})` }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/0 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-xs text-slate-100 sm:text-[13px]">
                  <div>
                    <p className="font-semibold">{talent.name}</p>
                    <p className="text-slate-300">{talent.city}</p>
                  </div>
                  <span className="rounded-full bg-slate-950/80 px-3 py-1 text-[11px] text-emerald-300 ring-1 ring-emerald-400/40">
                    {talent.tag}
                  </span>
                </div>
              </div>
              <div className="space-y-3 px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
                <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                  {talent.highlight}
                </p>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Disponible sur créneaux ciblés</span>
                  <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] text-cyan-300">
                    Voir le profil démo
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TalentShowcase;

