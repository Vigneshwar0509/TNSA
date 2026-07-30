import React from 'react';
import { Language } from '../types';
import { UPCOMING_TOURNAMENTS, ANNOUNCEMENTS } from '../data/committeeData';
import { Trophy, Calendar, MapPin, ExternalLink, Bell } from 'lucide-react';

interface TournamentsViewProps {
  currentLang: Language;
}

export const TournamentsView: React.FC<TournamentsViewProps> = ({ currentLang }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-[#111111] p-6 md:p-8 rounded-2xl border border-orange-900/30 shadow-2xl space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-600 text-black text-xs font-bold uppercase tracking-widest">
          <Trophy className="w-3.5 h-3.5 text-black" />
          <span>Sanctioned State Events</span>
        </div>
        <h2 className="text-2xl md:text-5xl font-bold text-white uppercase tracking-tight italic font-serif">
          {currentLang === 'ta' ? 'மாநில சிலம்பப் போட்டிகள் & அறிவிப்புகள்' : 'State Championships & Circulars'}
        </h2>
        <p className="text-xs md:text-sm text-slate-300 font-serif">
          Official sanction calendar for sub-junior, junior, senior, and referee grading meets in Tamil Nadu.
        </p>
      </div>

      {/* Upcoming Championships */}
      <div className="space-y-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-orange-500 font-bold block mb-1">State Calendar</span>
          <h3 className="text-2xl font-bold text-white uppercase italic tracking-tight font-serif flex items-center gap-2">
            <Calendar className="w-5 h-5 text-orange-500" />
            <span>Sanctioned State Championships</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {UPCOMING_TOURNAMENTS.map((t) => (
            <div key={t.id} className="bg-[#111111] rounded-2xl border border-orange-900/30 p-6 flex flex-col justify-between space-y-4 hover:border-orange-500 transition-all">
              <div className="space-y-2">
                <span className="inline-block px-2.5 py-0.5 bg-orange-600 text-black text-[10px] font-bold uppercase tracking-widest">
                  {t.status}
                </span>
                <h4 className="text-lg font-bold text-white font-serif uppercase italic tracking-tight">{t.title}</h4>
                <p className="text-xs font-bold text-orange-500/80 font-serif italic">{t.titleTamil}</p>
              </div>

              <div className="space-y-2 text-xs text-slate-300 bg-[#0c0c0c] p-3 rounded-xl border border-orange-900/30 font-serif">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                  <span>{t.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span className="truncate">{t.location}</span>
                </div>
                <div className="pt-1 text-[11px] text-orange-200/50 uppercase tracking-widest">
                  Category: <strong className="text-slate-200">{t.category}</strong>
                </div>
              </div>

              <button
                onClick={() => alert(`Online Registration for "${t.title}" is now open. Contact your District Secretary for player credentials.`)}
                className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-black rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Register Player / Club</span>
                <ExternalLink className="w-3.5 h-3.5 text-black" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Announcements Board */}
      <div className="bg-[#111111] p-6 md:p-8 rounded-2xl border border-orange-900/30 space-y-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-orange-500 font-bold block mb-1">Notice Board</span>
          <h3 className="text-2xl font-bold text-white uppercase italic tracking-tight font-serif flex items-center gap-2">
            <Bell className="w-5 h-5 text-orange-500" />
            <span>Official Announcements & Circulars</span>
          </h3>
        </div>

        <div className="space-y-3">
          {ANNOUNCEMENTS.map((ann) => (
            <div key={ann.id} className="bg-[#0c0c0c] p-4 rounded-xl border border-orange-900/30 space-y-1">
              <div className="flex items-center justify-between text-xs font-serif">
                <span className="font-bold text-orange-500 uppercase tracking-widest">{ann.category}</span>
                <span className="text-orange-200/40 text-[10px]">{ann.date}</span>
              </div>
              <h4 className="text-base font-bold text-white uppercase tracking-tight font-serif italic">{ann.title}</h4>
              <p className="text-xs text-orange-300 font-serif italic">{ann.titleTamil}</p>
              <p className="text-xs text-slate-300 pt-1 leading-relaxed font-serif">{ann.content}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
