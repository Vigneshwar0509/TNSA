import React from 'react';
import { Language, District } from '../types';
import { Users, ChevronRight, MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import { TSCLogo, SAILogo, ISCLogo, EcosocUnLogo } from './Logos';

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
  const masterCount = districts.reduce((count, district) => count + district.masters.length, 0);

  return (
    <div className="space-y-7">
      <section className="relative isolate min-h-[480px] overflow-hidden rounded-[2rem] bg-[#194d68] shadow-2xl">
        <img
          src="https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=1600&q=80"
          alt="Silambam Traditional Martial Art"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0d2c3d] via-[#194d68]/95 to-[#194d68]/55" />
        <div className="absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full border border-[#e1a15e]/25 sm:h-[28rem] sm:w-[28rem]" />
        <div className="absolute -right-10 -top-14 -z-10 h-64 w-64 rounded-full border border-[#e1a15e]/20 sm:h-96 sm:w-96" />

        <div className="grid min-h-[480px] items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.25fr_0.75fr] lg:p-14">
          <div className="max-w-3xl space-y-6 text-white">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e1a15e]/50 bg-[#0d2c3d]/70 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f2c08c]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Living Tamil Martial Heritage</span>
            </div>

            <div className="space-y-3">
              <h1 className="max-w-2xl text-4xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                {currentLang === 'ta' ? 'தமிழ்நாடு சிலம்பம் கமிட்டி' : 'Tamil Nadu Silambam Committee'}
              </h1>
              <p className="text-lg font-semibold text-[#e7b77e] sm:text-2xl">
                மாநில அதிகாரப்பூர்வ தலைமை நிர்வாகக் குழு
              </p>
            </div>

            <p className="max-w-2xl text-sm leading-7 text-[#f2eee5]/85 sm:text-base">
              {currentLang === 'ta'
                ? 'தமிழ்நாட்டின் 14 மாவட்ட சிலம்பக் கமிட்டிகளின் அதிகாரப்பூர்வ இணையதளம். ஆசான்கள், சங்கங்கள், விளையாட்டு இடஒதுக்கீடு மற்றும் சான்றிதழ் சரிபார்ப்பு விவரங்களை இங்கே காணலாம்.'
                : 'Official state apex council governing 14 district Silambam bodies, certified grandmasters (Asans), referee Dan belt accreditation, and Tamil Nadu Public Sector & College Sports Quota under SDAT, SAI, ISC & ECOSOC UN affiliation.'}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onSelectDistrict('chengalpattu')}
                className="group flex items-center gap-2 rounded-full bg-[#e1a15e] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#17374a] shadow-lg transition hover:bg-[#f0bd83] active:scale-[0.98]"
              >
                <span>Explore Chengalpattu Association</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={onExploreDistricts}
                className="flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white backdrop-blur transition hover:bg-white/20"
              >
                <Users className="h-4 w-4 text-[#e7b77e]" />
                <span>Browse All 14 Districts</span>
              </button>
            </div>
          </div>

          <div className="hidden justify-self-end lg:block">
            <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-[#e1a15e]/40 bg-[#0d2c3d]/35 p-7 backdrop-blur-sm xl:h-72 xl:w-72">
              <div className="absolute inset-3 rounded-full border border-white/15" />
              <TSCLogo className="h-full w-full drop-shadow-2xl" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:flex sm:items-center sm:gap-8 lg:col-span-2">
            <div>
              <span className="block text-2xl font-black text-white">{districts.length}</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">District associations</span>
            </div>
            <div>
              <span className="block text-2xl font-black text-white">{masterCount}</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">Listed masters</span>
            </div>
            <div className="col-span-2 flex items-center gap-4 sm:ml-auto sm:col-span-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">Affiliated with</span>
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2">
                <TSCLogo size={24} />
                <SAILogo size={24} />
                <ISCLogo size={24} />
                <EcosocUnLogo size={24} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-[#d8cbb7] bg-[#fffaf0] p-5 shadow-sm sm:p-7">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-[#e6dac8] pb-4">
          <div>
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#9a6035]">Across Tamil Nadu</span>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#17374a] sm:text-xl">
              <MapPin className="h-5 w-5 text-[#b77742]" />
              <span>Select District Association Portal</span>
            </h2>
          </div>
          <span className="rounded-full bg-[#e9dfce] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#536978]">
            {districts.length} Districts Affiliated
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {districts.map((district) => (
            <button
              key={district.id}
              onClick={() => onSelectDistrict(district.id)}
              className={`group flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition ${
                district.id === 'chengalpattu'
                  ? 'border-[#1f5874] bg-[#1f5874] text-[#fffaf0] shadow-sm'
                  : 'border-[#ded3c2] bg-white text-[#3d5968] hover:border-[#b77742] hover:bg-[#f7efe2]'
              }`}
            >
              <span>{district.name}</span>
              <span className="text-[10px] opacity-65">({district.nameTamil})</span>
              {district.id === 'chengalpattu' && <ArrowUpRight className="h-3.5 w-3.5 text-[#efba80]" />}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
