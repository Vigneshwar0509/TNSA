import React from 'react';
import { Language, District } from '../types';
import { ShieldCheck, Users, Trophy, ChevronRight, Sparkles, Award, MapPin, GraduationCap } from 'lucide-react';
import { TSCLogo, SAILogo, ISCLogo, EcosocUnLogo, TNGovtEmblem } from './Logos';

interface HeroProps {
  currentLang: Language;
  districts: District[];
  onSelectDistrict: (districtId: string) => void;
  onExploreDistricts: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  currentLang,
  districts,
  onSelectDistrict,
  onExploreDistricts
}) => {
  return (
    <div className="space-y-8 font-serif">
      
      {/* Main Hero Visual Card */}
      <div className="relative rounded-2xl overflow-hidden bg-[#700000] border-2 border-[#facc15] shadow-2xl">
        
        {/* Background Image with Dark Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=1600&q=80"
            alt="Silambam Traditional Martial Art"
            className="w-full h-full object-cover filter brightness-30 contrast-125 mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#450a0a] via-[#700000]/90 to-[#450a0a]/80"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 p-6 md:p-12 lg:p-16 space-y-6 max-w-4xl text-white">
          
          {/* Top Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#facc15] text-[#700000] text-xs font-black uppercase tracking-widest rounded shadow">
              <TNGovtEmblem size={16} />
              <span>Government Recognized State Body</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#450a0a] text-[#fef08a] border border-[#facc15]/40 text-xs font-bold uppercase tracking-widest rounded">
              <span>3% Sports Quota Sanctioned</span>
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-white uppercase tracking-tight leading-tight">
              {currentLang === 'ta' ? 'தமிழ்நாடு சிலம்பம் கமிட்டி' : 'Tamil Nadu Silambam Committee'}
            </h1>
            <p className="text-xl sm:text-2xl font-bold text-[#facc15] italic">
              மாநில அதிகாரப்பூர்வ தலைமை நிர்வாகக் குழு
            </p>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-[#fefce8]/90 leading-relaxed max-w-2xl">
            {currentLang === 'ta'
              ? 'தமிழ்நாட்டின் 14 மாவட்ட சிலம்பக் கமிட்டிகளின் அதிகாரப்பூர்வ இணையதளம். ஆசான்கள், சங்கங்கள், 3% விளையாட்டு இடஒதுக்கீடு மற்றும் சான்றிதழ் சரிபார்ப்பு விவரங்களை இங்கே காணலாம்.'
              : 'Official state apex council governing 14 district Silambam bodies, certified grandmasters (Asans), referee Dan belt accreditation, and 3% Tamil Nadu Public Sector & College Sports Quota under SDAT, SAI, ISC & ECOSOC UN affiliation.'}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            
            {/* Primary Action: Go to Chengalpattu Featured District */}
            <button
              onClick={() => onSelectDistrict('chengalpattu')}
              className="flex items-center gap-2 px-6 py-3.5 rounded bg-[#facc15] hover:bg-[#eab308] text-[#700000] font-black text-xs uppercase tracking-widest shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              <span>Explore Chengalpattu Association</span>
              <ChevronRight className="w-4 h-4 text-[#700000] stroke-[3]" />
            </button>

            {/* Secondary Action: All 14 Districts */}
            <button
              onClick={onExploreDistricts}
              className="flex items-center gap-2 px-6 py-3.5 rounded bg-[#450a0a] hover:bg-[#600000] text-white font-bold text-xs uppercase tracking-widest border border-[#facc15]/50 shadow-lg transition-all"
            >
              <Users className="w-4 h-4 text-[#facc15]" />
              <span>Browse All 14 Districts</span>
            </button>
          </div>

          {/* 4 Logos Bar inside Hero */}
          <div className="pt-6 border-t border-[#facc15]/30 flex flex-wrap items-center gap-6">
            <span className="text-[10px] font-bold text-[#fef08a] uppercase tracking-[0.2em] block w-full sm:w-auto">
              Accredited International Bodies:
            </span>
            <div className="flex items-center gap-4 bg-[#450a0a]/90 p-2.5 rounded-xl border border-[#facc15]/40">
              <div className="flex items-center gap-2 text-xs font-bold text-[#facc15] uppercase tracking-widest">
                <TSCLogo size={26} />
                <span>TSC State</span>
              </div>
              <div className="w-px h-6 bg-[#facc15]/30"></div>
              <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest">
                <SAILogo size={26} />
                <span>SAI India</span>
              </div>
              <div className="w-px h-6 bg-[#facc15]/30"></div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#fef08a] uppercase tracking-widest">
                <ISCLogo size={26} />
                <span>ISC World</span>
              </div>
              <div className="w-px h-6 bg-[#facc15]/30"></div>
              <div className="flex items-center gap-2 text-xs font-bold text-sky-200 uppercase tracking-widest">
                <EcosocUnLogo size={26} />
                <span>ECOSOC UN</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 14 Districts Quick Selector Bar */}
      <div className="bg-white text-slate-900 p-6 rounded-2xl border-2 border-[#800000] shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b-2 border-[#800000] pb-3">
          <div className="flex items-center gap-2 text-[#800000] font-black text-sm uppercase tracking-wider">
            <MapPin className="w-5 h-5 text-[#800000]" />
            <span>Select District Association Portal:</span>
          </div>
          <span className="text-xs font-bold bg-[#fefce8] text-[#700000] border border-[#facc15] px-2.5 py-1 rounded uppercase tracking-widest">
            14 Districts Affiliated
          </span>
        </div>

        {/* District Chips */}
        <div className="flex flex-wrap gap-2">
          {districts.map((d) => (
            <button
              key={d.id}
              onClick={() => onSelectDistrict(d.id)}
              className={`px-3 py-2 rounded text-xs font-bold border transition-all flex items-center gap-1.5 uppercase tracking-wider ${
                d.id === 'chengalpattu'
                  ? 'bg-[#800000] text-[#facc15] border-[#800000] font-extrabold shadow'
                  : 'bg-slate-50 text-slate-800 border-slate-300 hover:border-[#800000] hover:bg-[#fefce8]'
              }`}
            >
              <span>{d.name}</span>
              <span className="text-[10px] opacity-70">({d.nameTamil})</span>
              {d.id === 'chengalpattu' && (
                <span className="w-2 h-2 rounded-full bg-[#facc15] animate-pulse"></span>
              )}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};

