'use client';

import React, { useState } from 'react';

export default function FormSection() {
  const [fullname, setFullname] = useState('');
  const [phone, setPhone] = useState('');
  const [mode, setMode] = useState('Presentiel');

  // Remplace par le lien du groupe WhatsApp CIFOMA
  const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/ExempleLienCIFOMA";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullname || !phone) return;
    window.location.href = WHATSAPP_GROUP_URL;
  };

  return (
    <section id="inscription" className="py-16 px-6 bg-slate-900 text-white relative">
      <div className="max-w-lg mx-auto bg-slate-950 p-8 rounded-3xl border-2 border-amber-500/50 shadow-2xl shadow-amber-500/10">
        
        <div className="text-center mb-6">
          <span className="bg-amber-500/20 text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30 inline-block mb-3">
            Inscriptions Ouvertes • 35 000 FCFA
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-white">Réservation Express CIFOMA</h2>
          <p className="text-slate-300 text-xs md:text-sm mt-2">
            Remplissez ce formulaire pour rejoindre directement le <strong>Groupe WhatsApp Officiel</strong> de la formation.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Nom & Prénoms *
            </label>
            <input
              type="text"
              required
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              placeholder="Ex: Ouedraogo Karim"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Numéro WhatsApp *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ex: +226 70 00 00 00"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Mode de participation *
            </label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-amber-500 text-sm"
            >
              <option value="Presentiel">Présentiel (Wemtenga, Ouagadougou)</option>
              <option value="EnLigne">En Ligne</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black py-4 rounded-xl text-base transition transform active:scale-95 shadow-xl shadow-amber-500/20 mt-2 flex items-center justify-center gap-2"
          >
            <span>💬 Valider et Rejoindre le Groupe WhatsApp</span>
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
          📍 Lieu : Wemtenga, Ouagadougou - Burkina Faso <br />
          💳 Tarif : 35 000 FCFA
        </div>
      </div>
    </section>
  );
}