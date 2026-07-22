import React from 'react';

export default function Program() {
  const steps = [
    { num: "01", title: "Prise en main d'EPANET", desc: "Interface, paramétrage des nœuds, conduites, réservoirs et briques de base d'un réseau hydraulique." },
    { num: "02", title: "Dimensionnement & Calculs", desc: "Simulation du comportement hydraulique, analyse des débits, vitesses et pertes de charge." },
    { num: "03", title: "Équipements Avancés", desc: "Modélisation des pompes, vannes, régulateurs et gestion des variations de la demande en eau." },
    { num: "04", title: "Cas Pratiques & Qualité d'Eau", desc: "Projets réels d'AEP (Alimentation en Eau Potable) et analyse de la qualité de l'eau dans le réseau." },
  ];

  return (
    <section id="programme" className="py-16 px-6 bg-slate-950 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">Programme CIFOMA</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-2">Ce que vous allez maîtriser</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {steps.map((s, i) => (
            <div key={i} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition">
              <div className="text-amber-400 font-black text-2xl mb-2">{s.num}.</div>
              <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
              <p className="text-slate-300 text-xs md:text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-amber-500/20 p-8 rounded-3xl border border-amber-500/50 text-center mb-8 shadow-xl">
          <span className="text-2xl">💡</span>
          <h3 className="text-xl font-bold text-amber-300 mt-2 mb-2">Formation Certifiante CIFOMA</h3>
          <p className="text-slate-200 text-sm max-w-xl mx-auto leading-relaxed">
            Repartez avec des compétences directement applicables sur le terrain et votre attestation de formation.
          </p>
        </div>
      </div>
    </section>
  );
}