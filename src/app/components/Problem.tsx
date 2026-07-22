import React from 'react';

export default function Problem() {
  return (
    <section className="py-16 px-6 bg-slate-900 border-y border-slate-800 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-red-400 text-xs font-bold uppercase tracking-wider">Le constat du secteur</span>
          <h2 className="text-2xl md:text-4xl font-black text-white mt-2 mb-4">
            Pourquoi la maîtrise d'EPANET fait toute la différence ?
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto">
            Dans les bureaux d'études et sur les chantiers, les calculs manuels ne suffisent plus. Les recruteurs exigent des profils capables de modéliser rapidement des réseaux complexes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-slate-950 p-6 rounded-2xl border border-red-500/30">
            <div className="w-10 h-10 bg-red-500/10 text-red-400 rounded-xl flex items-center justify-center font-bold text-xl mb-4">1</div>
            <h3 className="font-bold text-lg mb-2 text-white">Calculs lents & erreurs</h3>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
              Tenter de dimensionner des conduites et pertes de charge sans logiciel adapté vous fait perdre un temps précieux sur vos projets.
            </p>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-red-500/30">
            <div className="w-10 h-10 bg-red-500/10 text-red-400 rounded-xl flex items-center justify-center font-bold text-xl mb-4">2</div>
            <h3 className="font-bold text-lg mb-2 text-white">Opportunités manquées</h3>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
              Les appels d'offres et cabinets d'ingénierie recherchent en priorité des techniciens et ingénieurs autonomes sur EPANET.
            </p>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-red-500/30">
            <div className="w-10 h-10 bg-red-500/10 text-red-400 rounded-xl flex items-center justify-center font-bold text-xl mb-4">3</div>
            <h3 className="font-bold text-lg mb-2 text-white">Manque de pratique concrète</h3>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
              Beaucoup connaissent le nom du logiciel mais ne savent pas configurer des pompes, réservoirs ou régulateurs de pression en condition réelle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}