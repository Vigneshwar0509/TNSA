import React, { useState } from 'react';
import { District, Master, Language } from '../types';
import { MasterCard } from './MasterCard';
import { ArrowLeft, Users, Building, Award, Calendar, Phone, Mail, MapPin, Plus, ShieldCheck, Search, Filter } from 'lucide-react';
import { TSCLogo } from './Logos';

interface DistrictDetailProps {
  district: District;
  currentLang: Language;
  onBack: () => void;
  onViewMasterDetails: (master: Master) => void;
  onOpenAddMaster: (districtId: string) => void;
}

export const DistrictDetail: React.FC<DistrictDetailProps> = ({
  district,
  currentLang,
  onBack,
  onViewMasterDetails,
  onOpenAddMaster
}) => {
  const [filterDesignation, setFilterDesignation] = useState<string>('all');
  const [districtSearch, setDistrictSearch] = useState<string>('');

  // Filter masters inside this district
  const filteredMasters = district.masters.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(districtSearch.toLowerCase()) ||
      m.nameTamil.includes(districtSearch) ||
      m.designation.toLowerCase().includes(districtSearch.toLowerCase());

    if (filterDesignation === 'all') return matchesSearch;
    if (filterDesignation === 'president') {
      return matchesSearch && (m.designation.toLowerCase().includes('president') || m.designation.toLowerCase().includes('patron'));
    }
    if (filterDesignation === 'secretary') {
      return matchesSearch && m.designation.toLowerCase().includes('secretary');
    }
    if (filterDesignation === 'treasurer') {
      return matchesSearch && m.designation.toLowerCase().includes('treasurer');
    }
    if (filterDesignation === 'coaches') {
      return matchesSearch && (m.designation.toLowerCase().includes('coach') || m.designation.toLowerCase().includes('director') || m.designation.toLowerCase().includes('master'));
    }
    return matchesSearch;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Navigation Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#111111] p-4 rounded-xl border border-orange-900/30 shadow-md">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded bg-[#18181b] hover:bg-[#222225] text-orange-400 font-bold text-xs uppercase tracking-widest border border-orange-900/40 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 text-orange-500" />
          <span>{currentLang === 'ta' ? '← அனைத்து 14 மாவட்டங்களுக்குச் செல்' : '← Back to All 14 Districts'}</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="bg-[#0c0c0c] px-3 py-1.5 rounded border border-orange-900/40 flex items-center gap-2 text-xs font-bold text-orange-300 uppercase tracking-widest">
            <TSCLogo size={22} />
            <span>Council Code: <strong className="text-orange-500 font-serif italic text-sm">{district.code}</strong></span>
          </div>
          <button
            onClick={() => onOpenAddMaster(district.id)}
            className="flex items-center gap-1.5 px-4 py-2 rounded bg-orange-600 hover:bg-orange-500 text-black font-bold text-xs uppercase tracking-widest shadow-md transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Register Master</span>
          </button>
        </div>
      </div>

      {/* Hero Banner Section with Group Photo */}
      <div className="relative rounded-2xl overflow-hidden bg-[#111111] border border-orange-900/30 shadow-2xl">
        {/* Wide Group Photo Image */}
        <div className="relative h-72 md:h-96 w-full overflow-hidden bg-[#0c0c0c]">
          <img
            src={district.heroBannerImage}
            alt={`${district.name} District banner`}
            className="w-full h-full object-cover object-center filter brightness-90 hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-[#0c0c0c]/60 to-transparent"></div>
          
          {/* Overlay Group Photo Badge Banner */}
          <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
            <span className="bg-orange-600 text-black font-bold text-xs px-3.5 py-1.5 uppercase tracking-widest shadow-lg">
              Official District Executive Board
            </span>
            <span className="bg-[#18181b] text-orange-200 font-bold text-xs px-3.5 py-1.5 border border-orange-900/40 uppercase tracking-widest shadow-lg">
              TamilNadu Silambam Committee
            </span>
          </div>

          {/* Group Photo Caption Bar at Bottom of Banner */}
          <div className="absolute bottom-4 left-4 right-4 bg-[#111111]/90 backdrop-blur-md p-3 rounded-xl border border-orange-900/40 shadow-lg text-xs md:text-sm text-orange-200/90 font-serif italic flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-orange-500 shrink-0"></span>
              <span>{district.groupPhotoCaption}</span>
            </div>
            {district.heroImageCredit && (
              <a
                href={district.heroImageCredit.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[9px] text-white/70 hover:text-white text-right shrink-0"
              >
                Photo: {district.heroImageCredit.attribution} · {district.heroImageCredit.license}
              </a>
            )}
          </div>
        </div>

        {/* District Title & Description Info Box */}
        <div className="p-6 md:p-8 bg-[#111111] border-t border-orange-900/30">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-orange-900/30">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tight italic font-serif">
                  {district.name} Council
                </h1>
                <span className="text-xl md:text-2xl font-bold text-orange-500/80 font-serif italic">
                  ({district.nameTamil} மாவட்டம்)
                </span>
              </div>
              <p className="text-sm md:text-base text-slate-300 mt-2 max-w-3xl leading-relaxed font-serif">
                {currentLang === 'ta' ? district.descriptionTamil : district.description}
              </p>
            </div>

            {/* Quick Contact Person Card */}
            <div className="bg-[#0c0c0c] p-4 rounded-xl border border-orange-900/40 shrink-0 min-w-[260px] shadow-inner">
              <span className="text-[10px] font-bold text-orange-500 uppercase tracking-[0.2em] block mb-1">
                District Chief Representative
              </span>
              <p className="text-sm font-bold text-white font-serif">{district.contactPerson}</p>
              <div className="mt-2 space-y-1 text-xs text-slate-300">
                {district.contactPhone && (
                  <a href={`tel:${district.contactPhone}`} className="flex items-center gap-2 text-orange-400 hover:underline">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{district.contactPhone}</span>
                  </a>
                )}
                {district.email && (
                  <a href={`mailto:${district.email}`} className="flex items-center gap-2 text-slate-300 hover:underline">
                    <Mail className="w-3.5 h-3.5 text-orange-400" />
                    <span className="truncate">{district.email}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Quick Statistics Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            <div className="bg-[#0c0c0c] p-4 rounded-xl border border-orange-900/30 text-center">
              <Award className="w-6 h-6 text-orange-500 mx-auto mb-1" />
              <div className="text-2xl font-bold text-white font-serif italic">
                {district.masters.filter((master) => master.isVerified !== false).length}
              </div>
              <div className="text-[10px] text-orange-200/50 uppercase tracking-widest font-bold">Certified Masters</div>
            </div>
            <div className="bg-[#0c0c0c] p-4 rounded-xl border border-orange-900/30 text-center">
              <Building className="w-6 h-6 text-orange-400 mx-auto mb-1" />
              <div className="text-2xl font-bold text-white font-serif italic">{district.clubsCount ?? '—'}</div>
              <div className="text-[10px] text-orange-200/50 uppercase tracking-widest font-bold">Affiliated Clubs</div>
            </div>
            <div className="bg-[#0c0c0c] p-4 rounded-xl border border-orange-900/30 text-center">
              <Users className="w-6 h-6 text-orange-300 mx-auto mb-1" />
              <div className="text-2xl font-bold text-white font-serif italic">
                {district.studentCount === null ? '—' : `${district.studentCount}+`}
              </div>
              <div className="text-[10px] text-orange-200/50 uppercase tracking-widest font-bold">Registered Athletes</div>
            </div>
            <div className="bg-[#0c0c0c] p-4 rounded-xl border border-orange-900/30 text-center">
              <Calendar className="w-6 h-6 text-amber-500 mx-auto mb-1" />
              <div className="text-2xl font-bold text-white font-serif italic">{district.establishedYear ?? '—'}</div>
              <div className="text-[10px] text-orange-200/50 uppercase tracking-widest font-bold">Established Year</div>
            </div>
          </div>
        </div>
      </div>

      {/* Master Directory & Designation Filters Section */}
      <div className="space-y-6">
        
        {/* Section Header & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#111111] p-5 rounded-xl border border-orange-900/30">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-orange-500 font-bold block mb-1">Board of Masters & Designations</span>
            <h2 className="text-2xl font-bold text-white uppercase tracking-tight font-serif flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-orange-500" />
              <span>{district.name} Executive Officers</span>
            </h2>
          </div>

          {/* Search inside district & Category Tabs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-orange-400/60" />
              <input
                type="text"
                value={districtSearch}
                onChange={(e) => setDistrictSearch(e.target.value)}
                placeholder="Search master or designation..."
                className="pl-9 pr-3 py-1.5 text-xs rounded bg-[#0c0c0c] text-white border border-orange-900/40 focus:ring-1 focus:ring-orange-500 outline-none w-full sm:w-48 font-serif"
              />
            </div>

            <div className="flex items-center gap-1 bg-[#0c0c0c] p-1 rounded border border-orange-900/40 overflow-x-auto text-xs uppercase tracking-wider font-bold">
              <button
                onClick={() => setFilterDesignation('all')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  filterDesignation === 'all' ? 'bg-orange-600 text-black' : 'text-orange-200/60 hover:text-white'
                }`}
              >
                All ({district.masters.length})
              </button>
              <button
                onClick={() => setFilterDesignation('president')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  filterDesignation === 'president' ? 'bg-orange-600 text-black' : 'text-orange-200/60 hover:text-white'
                }`}
              >
                Presidents
              </button>
              <button
                onClick={() => setFilterDesignation('secretary')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  filterDesignation === 'secretary' ? 'bg-orange-600 text-black' : 'text-orange-200/60 hover:text-white'
                }`}
              >
                Secretaries
              </button>
              <button
                onClick={() => setFilterDesignation('coaches')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  filterDesignation === 'coaches' ? 'bg-orange-600 text-black' : 'text-orange-200/60 hover:text-white'
                }`}
              >
                Coaches
              </button>
            </div>
          </div>
        </div>

        {/* Master Cards Grid */}
        {filteredMasters.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMasters.map((master) => (
              <MasterCard
                key={master.id}
                master={master}
                currentLang={currentLang}
                onViewDetails={onViewMasterDetails}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#111111] rounded-2xl p-12 text-center border border-orange-900/30 space-y-3">
            <Users className="w-12 h-12 text-orange-900/50 mx-auto" />
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">No masters found matching filter</h3>
            <p className="text-xs text-orange-200/60 max-w-md mx-auto">
              Try adjusting your search criteria or register a new master for {district.name} District.
            </p>
            <button
              onClick={() => {
                setDistrictSearch('');
                setFilterDesignation('all');
              }}
              className="px-4 py-2 bg-[#18181b] hover:bg-[#222225] text-orange-400 rounded text-xs font-bold uppercase tracking-wider border border-orange-900/40"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* District Office & Headquarters Footer Card */}
      <div className="bg-[#111111] p-6 rounded-2xl border border-orange-900/30 text-slate-300 text-xs space-y-3">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-xs uppercase tracking-widest font-serif">
          <MapPin className="w-4 h-4 text-orange-500" />
          <span>{district.name} District Council Secretariat</span>
        </div>
        <p className="text-slate-300 font-serif">{district.headquarters}</p>
        <p className="text-orange-200/60 font-serif">
          For district championships, referee accreditation, or school affiliations in {district.name}, contact the District Secretary
          {district.contactPhone && <> at <strong className="text-orange-400">{district.contactPhone}</strong></>}
          {district.contactPhone && district.email ? ' or email ' : !district.contactPhone && district.email ? ' by email ' : ''}
          {district.email && <strong className="text-orange-300">{district.email}</strong>}.
        </p>
      </div>

    </div>
  );
};
