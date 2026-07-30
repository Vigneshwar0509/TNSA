import React from 'react';
import { Master, Language } from '../types';
import { Award, Phone, Mail, MapPin, Building, Star, ShieldCheck, ExternalLink } from 'lucide-react';

interface MasterCardProps {
  master: Master;
  currentLang: Language;
  onViewDetails: (master: Master) => void;
}

export const MasterCard: React.FC<MasterCardProps> = ({ master, currentLang, onViewDetails }) => {
  // Designation styling colors for Official Government theme
  const getDesignationBadgeColor = (desig: string) => {
    const lower = desig.toLowerCase();
    if (lower.includes('president') || lower.includes('patron')) {
      return 'bg-[#700000] text-[#facc15] font-black uppercase tracking-wider shadow-sm';
    }
    if (lower.includes('secretary')) {
      return 'bg-[#facc15] text-[#700000] font-bold uppercase tracking-wider shadow-sm';
    }
    if (lower.includes('treasurer')) {
      return 'bg-slate-800 text-white font-bold uppercase tracking-wider';
    }
    return 'bg-slate-100 text-slate-800 border border-slate-300 font-bold uppercase tracking-wider';
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-[#800000] hover:border-[#facc15] shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group font-serif">
      
      {/* Top Banner Accent */}
      <div className="h-2 bg-[#700000]"></div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Header row with photo & title info */}
          <div className="flex gap-4 items-start">
            
            {/* Master Photo Container */}
            <div className="relative shrink-0">
              <div className="w-20 h-24 md:w-24 md:h-28 rounded-lg overflow-hidden border-2 border-[#800000] group-hover:border-[#facc15] transition-colors shadow bg-slate-100">
                <img
                  src={master.photoUrl}
                  alt={master.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              {master.isChiefMaster && (
                <span className="absolute -bottom-2 -right-1 bg-[#facc15] text-[#700000] p-1 rounded-full shadow-md border border-[#700000]" title="Chief Master">
                  <Star className="w-3.5 h-3.5 fill-current" />
                </span>
              )}
            </div>

            {/* Master Identity Info */}
            <div className="flex-1 min-w-0">
              {/* Designation Badge */}
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className={`inline-flex items-center gap-1 text-[10px] px-2.5 py-0.5 rounded ${getDesignationBadgeColor(master.designation)}`}>
                  <ShieldCheck className="w-3 h-3" />
                  <span>{currentLang === 'ta' ? master.designationTamil : master.designation}</span>
                </span>
              </div>

              {/* Master Full Name */}
              <h3 className="text-base md:text-lg font-black text-[#700000] tracking-tight uppercase leading-tight group-hover:text-[#b91c1c] transition-colors">
                {master.name}
              </h3>
              <p className="text-xs font-bold text-amber-900 mb-2 italic">
                {master.nameTamil}
              </p>

              {/* Belt Rank */}
              <div className="flex items-center gap-1.5 text-xs text-slate-700 font-bold">
                <Award className="w-3.5 h-3.5 text-[#700000] shrink-0" />
                <span className="truncate">{master.beltRank}</span>
              </div>
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="mt-4 pt-3 border-t border-slate-200 space-y-2 text-xs text-slate-700">
            
            {/* Academy Name */}
            <div className="flex items-start gap-2">
              <Building className="w-3.5 h-3.5 text-[#700000] shrink-0 mt-0.5" />
              <span className="text-slate-900 font-semibold italic line-clamp-1">{master.academyName}</span>
            </div>

            {/* Experience & District */}
            <div className="flex items-center justify-between text-[10px] text-slate-800 uppercase tracking-wider bg-[#fefce8] p-2 rounded border border-[#facc15]">
              <span>District: <strong className="text-[#700000]">{master.districtName}</strong></span>
              <span>Exp: <strong className="text-[#700000]">{master.experienceYears}+ Yrs</strong></span>
            </div>

            {/* Top Achievements snippet */}
            {master.achievements.length > 0 && (
              <p className="text-[11px] text-slate-600 italic line-clamp-2 pt-1">
                "{master.achievements[0]}"
              </p>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
          <a
            href={`tel:${master.phone}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-[#700000] text-xs font-bold uppercase tracking-wider border border-slate-300 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#700000]" />
            <span>Call</span>
          </a>

          <button
            onClick={() => onViewDetails(master)}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded bg-[#700000] hover:bg-[#800000] text-[#facc15] text-xs font-black uppercase tracking-wider shadow transition-all active:scale-95"
          >
            <span>Full Profile</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#facc15]" />
          </button>
        </div>

      </div>
    </div>
  );
};

