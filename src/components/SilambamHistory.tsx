import React from 'react';
import { WeaponStyle, Language } from '../types';
import { WEAPON_STYLES } from '../data/committeeData';
import { BookOpen, ShieldCheck, Award, Sparkles } from 'lucide-react';

interface SilambamHistoryProps {
  currentLang: Language;
}

export const SilambamHistory: React.FC<SilambamHistoryProps> = ({ currentLang }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Title Header */}
      <div className="bg-[#111111] p-6 md:p-8 rounded-2xl border border-orange-900/30 shadow-2xl space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-600 text-black text-xs font-bold uppercase tracking-widest">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Intangible Martial Heritage</span>
        </div>
        <h2 className="text-2xl md:text-5xl font-bold text-white uppercase tracking-tight italic font-serif">
          {currentLang === 'ta' ? 'சிலம்பக் கலை வரலாறு & ஆயுதக் கலைகள்' : 'Silambam Heritage & Ancient Weaponry'}
        </h2>
        <p className="text-xs md:text-sm text-slate-300 leading-relaxed max-w-3xl font-serif">
          Silambam (சிலம்பம்) is one of the world's oldest stick-fencing martial arts, originating in ancient Tamilakam over 3,000 years ago during the Sangam period. Documented in classics like Silappatikaram, it was patronized by Chera, Chola, and Pandya dynasties and weaponized by freedom warriors like Rani Velu Nachiyar and Veerapandiya Kattabomman.
        </p>
      </div>

      {/* Weapons Showcase Grid */}
      <div className="space-y-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-orange-500 font-bold block mb-1">Traditional Martial Discipline</span>
          <h3 className="text-2xl font-bold text-white uppercase italic tracking-tight font-serif flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-orange-500" />
            <span>Core Silambam Weapons & Discipline</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WEAPON_STYLES.map((weapon) => (
            <div
              key={weapon.id}
              className="bg-[#111111] rounded-2xl border border-orange-900/30 hover:border-orange-500 shadow-xl overflow-hidden group transition-all"
            >
              <div className="h-48 w-full overflow-hidden relative bg-[#0c0c0c]">
                <img
                  src={weapon.imageUrl}
                  alt={weapon.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent"></div>
                <span className="absolute bottom-3 left-3 bg-[#0c0c0c]/90 text-orange-400 text-xs font-bold px-2.5 py-1 uppercase tracking-widest border border-orange-900/40">
                  {weapon.nameTamil}
                </span>
              </div>

              <div className="p-5 space-y-2">
                <h4 className="text-xl font-bold text-white uppercase tracking-tight italic font-serif">{weapon.name}</h4>
                <p className="text-xs font-bold text-orange-500 font-serif italic">{weapon.englishTranslation}</p>
                <p className="text-xs text-slate-300 leading-relaxed font-serif pt-1">{weapon.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Belt Dan Grading Hierarchy */}
      <div className="bg-[#111111] p-6 md:p-8 rounded-2xl border border-orange-900/30 space-y-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-orange-500 font-bold block mb-1">Accreditation Framework</span>
          <h3 className="text-2xl font-bold text-white uppercase italic tracking-tight font-serif flex items-center gap-2">
            <Award className="w-5 h-5 text-orange-500" />
            <span>Official TSC Dan Ranking Hierarchy</span>
          </h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="bg-[#0c0c0c] p-4 rounded-xl border border-orange-900/30 space-y-1">
            <span className="text-orange-500 font-bold uppercase tracking-wider block text-[10px]">1st to 3rd Dan</span>
            <strong className="text-white text-base font-serif italic">Instructor / Coach</strong>
            <p className="text-orange-200/50 text-[11px] font-serif">Qualified district trainer for junior practitioners.</p>
          </div>
          <div className="bg-[#0c0c0c] p-4 rounded-xl border border-orange-900/30 space-y-1">
            <span className="text-orange-400 font-bold uppercase tracking-wider block text-[10px]">4th to 6th Dan</span>
            <strong className="text-white text-base font-serif italic">Senior Asan / Master</strong>
            <p className="text-orange-200/50 text-[11px] font-serif">District examiner, technical board referee.</p>
          </div>
          <div className="bg-[#0c0c0c] p-4 rounded-xl border border-orange-900/30 space-y-1">
            <span className="text-orange-300 font-bold uppercase tracking-wider block text-[10px]">7th to 8th Dan</span>
            <strong className="text-white text-base font-serif italic">Grandmaster / Chief Patron</strong>
            <p className="text-orange-200/50 text-[11px] font-serif">State technical director & master curriculum chief.</p>
          </div>
          <div className="bg-[#0c0c0c] p-4 rounded-xl border border-orange-900/30 space-y-1">
            <span className="text-amber-500 font-bold uppercase tracking-wider block text-[10px]">9th Dan</span>
            <strong className="text-white text-base font-serif italic">Senior Grandmaster</strong>
            <p className="text-orange-200/50 text-[11px] font-serif">Lifetime apex honor for traditional preservation.</p>
          </div>
        </div>
      </div>

    </div>
  );
};
