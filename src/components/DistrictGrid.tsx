import React, { useState } from 'react';
import { District, Language } from '../types';
import { MapPin, Users, Building, ArrowRight, Sparkles, ShieldCheck, Search } from 'lucide-react';

interface DistrictGridProps {
  districts: District[];
  currentLang: Language;
  onSelectDistrict: (districtId: string) => void;
  searchQuery: string;
}

export const DistrictGrid: React.FC<DistrictGridProps> = ({
  districts,
  currentLang,
  onSelectDistrict,
  searchQuery
}) => {
  const [filterRegion, setFilterRegion] = useState<string>('all');

  // Filter 14 districts based on search or region
  const filteredDistricts = districts.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.nameTamil.includes(searchQuery) ||
      d.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.masters.some((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesSearch;
  });

  return (
    <div className="space-y-6 font-serif">
      
      {/* Title & Description Header */}
      <div className="bg-[#700000] text-white p-6 md:p-8 rounded-2xl border-2 border-[#facc15] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#facc15] font-black block mb-1">Statewide Affiliated Network</span>
          <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
            {currentLang === 'ta' ? '14 மாவட்ட சிலம்பக் கமிட்டிகள்' : '14 District Silambam Associations'}
          </h2>
          <p className="text-xs md:text-sm text-[#fefce8]/80 mt-1 max-w-2xl">
            {currentLang === 'ta'
              ? 'மாவட்டத்தைத் தொட்டு அதனுள் சென்று ஆசான்கள், புகைப்படங்கள் மற்றும் நிர்வாகிகளின் விபரங்களைக் காண்க.'
              : 'Select any district to enter and view its official group banner photo, executive board officers, and master directory.'}
          </p>
        </div>

        <div className="bg-[#450a0a] px-5 py-3 rounded-xl border border-[#facc15]/40 flex items-center gap-3 shrink-0">
          <ShieldCheck className="w-8 h-8 text-[#facc15]" />
          <div>
            <div className="text-xl font-black text-white italic">{districts.length} Councils</div>
            <div className="text-[10px] text-[#fef08a] font-bold uppercase tracking-widest">100% Accredited</div>
          </div>
        </div>
      </div>

      {/* Grid of 14 District Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDistricts.map((district) => (
          <div
            key={district.id}
            onClick={() => onSelectDistrict(district.id)}
            className="bg-white rounded-2xl border-2 border-[#800000] hover:border-[#facc15] shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden cursor-pointer group"
          >
            {/* Top Group Banner Image Preview */}
            <div className="relative h-48 w-full overflow-hidden bg-slate-900">
              <img
                src={district.heroBannerImage}
                alt={`${district.name} District banner`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#700000] via-[#700000]/30 to-transparent"></div>
              
              {/* Code Badge */}
              <div className="absolute top-3 left-3 bg-[#700000] text-[#facc15] text-xs font-black px-2.5 py-1 rounded border border-[#facc15] uppercase tracking-widest shadow">
                {district.code}
              </div>

              {/* Special Tag for Chengalpattu */}
              {district.id === 'chengalpattu' && (
                <div className="absolute top-3 right-3 bg-[#facc15] text-[#700000] text-[10px] font-black px-2.5 py-1 uppercase tracking-widest shadow rounded">
                  Featured Council
                </div>
              )}

              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight italic group-hover:text-[#facc15] transition-colors drop-shadow">
                    {district.name}
                  </h3>
                  <p className="text-xs font-bold text-[#fef08a] italic">
                    {district.nameTamil} மாவட்டம்
                  </p>
                </div>
                {district.heroImageCredit && (
                  <a
                    href={district.heroImageCredit.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="text-[8px] text-white/80 hover:text-white text-right"
                  >
                    Photo: {district.heroImageCredit.attribution}
                    <br />
                    {district.heroImageCredit.license}
                  </a>
                )}
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4 text-slate-800">
              
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {currentLang === 'ta' ? district.descriptionTamil : district.description}
              </p>

              {/* Master & Club Counts */}
              <div className="grid grid-cols-2 gap-2 text-xs bg-[#fefce8] p-3 rounded-xl border border-[#facc15]">
                <div className="flex items-center gap-2 text-slate-800">
                  <Users className="w-4 h-4 text-[#700000] shrink-0" />
                  <div>
                    <span className="block font-black text-[#700000] text-base italic">{district.masters.length}</span>
                    <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Masters</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-800">
                  <Building className="w-4 h-4 text-[#700000] shrink-0" />
                  <div>
                    <span className="block font-black text-[#700000] text-base italic">{district.clubsCount ?? '—'}</span>
                    <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Clubs</span>
                  </div>
                </div>
              </div>

              {/* Representative & Action Button */}
              <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
                <div className="text-[11px] text-slate-500 truncate uppercase tracking-wider">
                  Contact: <span className="text-[#700000] font-bold">{district.contactPerson}</span>
                </div>

                <div className="flex items-center gap-1 text-xs font-black uppercase tracking-widest text-[#700000] group-hover:text-amber-600 transition-colors shrink-0">
                  <span>Enter</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {filteredDistricts.length === 0 && (
        <div className="bg-[#111111] rounded-2xl p-12 text-center border border-orange-900/30 space-y-3">
          <MapPin className="w-12 h-12 text-orange-900/50 mx-auto" />
          <h3 className="text-lg font-bold text-white uppercase tracking-wider">No district found matching "{searchQuery}"</h3>
          <p className="text-xs text-orange-200/50">
            Please search among Chennai, Chengalpattu, Coimbatore, Erode, Kanchipuram, Karur, Madurai, Namakkal, Nilgiris, Pudukkottai, Salem, Virudhunagar, Thiruvallur, Tirunelveli.
          </p>
        </div>
      )}
    </div>
  );
};
