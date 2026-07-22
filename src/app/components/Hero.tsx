import React from 'react';

export default function Hero() {
  return (
    <section className="relative pt-24 md:pt-32 pb-16 px-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/40 px-4 py-2 rounded-full mb-6">
          <span className="h-2.5 w-2.5 bg-amber-400 rounded-full animate-ping"></span>
          <span className="text-amber-400 text-xs md:text-sm font-bold uppercase tracking-wider">
            Formation Pratique • Présentiel à Wemtenga & En Ligne
          </span>
        </div>

        <h1 className="text-3xl md:text-6xl font-black text-white leading-tight mb-6">
          Maîtrisez la Dimensionnement & Simulation des Réseaux d'Eau avec <br className="hidden md:block"/>
          <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent">
            EPANET
          </span>
        </h1>

        <p className="text-slate-300 text-base md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
          Devenez immédiatement opérationnel en ingénierie hydraulique. Apprenez à concevoir, modéliser et optimiser des réseaux d'eau exploitables sur le terrain.
        </p>

        <div className="flex flex-wrap justify-center gap-3 text-xs md:text-sm font-semibold text-slate-300 mb-10">
          <span className="bg-slate-800/90 px-3.5 py-2 rounded-xl border border-slate-700 text-amber-400">📍 Wemtenga, Ouagadougou</span>
          <span className="bg-slate-800/90 px-3.5 py-2 rounded-xl border border-slate-700 text-amber-400">💻 Option En Ligne Disponible</span>
          <span className="bg-slate-800/90 px-3.5 py-2 rounded-xl border border-slate-700 text-amber-400">💰 Tarif : 35 000 FCFA</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#inscription"
            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-8 py-4.5 rounded-2xl text-lg transition-all transform hover:scale-105 shadow-xl shadow-amber-500/25"
          >
            👉 Je réserve ma place maintenant
          </a>
        </div>
      </div>
    </section>
  );
}