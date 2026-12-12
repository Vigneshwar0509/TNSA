import React from 'react';
import { Master, Language } from '../types';
import { X, Award, Phone, Mail, Building, MapPin, ShieldCheck, CheckCircle2, Printer, Star } from 'lucide-react';
import { TSCLogo, SAILogo, ISCLogo, EcosocUnLogo } from './Logos';

interface MasterDetailModalProps {
  master: Master | null;
  currentLang: Language;
  onClose: () => void;
}

export const MasterDetailModal: React.FC<MasterDetailModalProps> = ({ master, currentLang, onClose }) => {
  if (!master) return null;

  const nameParts = master.name.replace(/^(Dr\.?\s+|Master\s+|Grandmaster\s+)/i, '').trim().split(/\s+/);
  const photoInitials = `${nameParts[0]?.[0] || ''}${nameParts[nameParts.length - 1]?.[0] || ''}`.toUpperCase();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-slate-900 border-2 border-emerald-500/50 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Top Header Controls */}
        <div className="flex items-center justify-between p-4 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <TSCLogo size={28} />
            <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">
              {master.isVerified === false ? 'Chennai District Official Profile' : 'TSC Certified Master Profile & ID Card'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700"
              title="Print ID Card"
            >
              <Printer className="w-3.5 h-3.5 text-amber-400" />
              <span>Print ID</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Main Profile Info Row */}
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center bg-slate-950/80 p-6 rounded-2xl border border-slate-800">
            
            {/* Master Photo */}
            <div className="relative shrink-0 mx-auto sm:mx-0">
              <div className="w-28 h-36 md:w-32 md:h-40 rounded-2xl overflow-hidden border-2 border-emerald-500 shadow-xl bg-slate-900">
                {master.photoUrl ? (
                  <img
                    src={master.photoUrl}
                    alt={master.name}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div
                    aria-label={`No portrait provided for ${master.name}`}
                    className="flex h-full w-full items-center justify-center bg-sky-100 text-3xl font-black text-sky-800"
                  >
                    {photoInitials}
                  </div>
                )}
              </div>
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-black px-3 py-0.5 rounded-full shadow border border-emerald-400 whitespace-nowrap">
                {master.isVerified === false ? 'CHENNAI OFFICIAL' : 'VERIFIED ASAN'}
              </span>
            </div>

            {/* Title & Belt info */}
            <div className="space-y-2 text-center sm:text-left flex-1">
              <div className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-bold border border-amber-500/40">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{master.designation}</span>
              </div>

                <h2 className="text-2xl md:text-3xl font-black text-white font-serif leading-tight">
                {master.name}
              </h2>
              {master.nameTamil && (
                <p className="text-sm font-bold text-emerald-400 font-serif">
                  {master.nameTamil}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs pt-1">
                <span className="flex items-center gap-1 text-amber-300 font-medium">
                  <Award className="w-4 h-4 text-amber-400" />
                  {master.beltRank || 'Not listed'}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-300 font-semibold">
                  {master.experienceYears > 0 ? `${master.experienceYears}+ Years Experience` : 'Experience not listed'}
                </span>
              </div>
            </div>
          </div>

          {/* Profile status card */}
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 p-6 rounded-2xl border-2 border-emerald-600/60 shadow-inner relative overflow-hidden space-y-4">
            
            <div className="flex items-center justify-between border-b border-emerald-800/60 pb-3">
              <div>
                <span className="text-[10px] font-bold text-amber-400 tracking-widest uppercase block">
                  {master.isVerified === false ? 'Chennai Committee Roster' : 'Official Accreditation Card'}
                </span>
                <h4 className="text-sm font-black text-white">TAMILNADU SILAMBAM COMMITTEE (TSC)</h4>
              </div>

              {master.isVerified !== false && (
                <div className="flex items-center gap-1">
                  <TSCLogo size={32} />
                  <SAILogo size={32} />
                  <ISCLogo size={32} />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">District Association:</span>
                <strong className="text-white font-serif">{master.districtName} District Silambam Committee</strong>
              </div>
              
              <div>
                <span className="text-slate-400 block text-[10px]">
                  {master.isVerified === false ? 'Roster Reference:' : 'Master Registration ID:'}
                </span>
                <strong className="text-amber-300 font-mono">
                  {master.isVerified === false
                    ? `CHN-OFFICIAL-${master.id.toUpperCase()}`
                    : `TSC-2026-ASAN-${master.id.toUpperCase()}`}
                </strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Status:</span>
                <strong className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {master.isVerified === false ? 'District roster listing' : 'Certified & Active'}
                </strong>
              </div>
            </div>

            {/* Fake Barcode */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              {master.isVerified !== false ? (
                <>
                  <div className="h-6 w-36 bg-slate-200/20 rounded flex items-center justify-around px-1 font-mono text-[8px] tracking-widest text-slate-300">
                    ||| | |||| || | |||| ||| |||
                  </div>
                  <span className="text-[9px] text-slate-500 font-mono">ECOSOC UN Accredited Seal</span>
                </>
              ) : (
                <span className="text-[9px] text-slate-400 font-mono">Source: Chennai district designation sheet</span>
              )}
            </div>
          </div>

          {/* Achievements */}
          {master.achievements.length > 0 && <div>
            <h4 className="text-sm font-bold text-white font-serif flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 text-amber-400" />
              <span>Key Career Achievements & Honors</span>
            </h4>
            <div className="space-y-2">
              {master.achievements.map((ach, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{ach}</span>
                </div>
              ))}
            </div>
          </div>}

          {/* Contact Details */}
          {(master.phone || master.email) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
              {master.phone && (
                <a
                  href={`tel:${master.phone}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/50 hover:bg-emerald-900/60 text-emerald-200 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400">Direct Phone:</span>
                    <strong className="text-white">{master.phone}</strong>
                  </div>
                </a>
              )}

              {master.email && (
                <a
                  href={`mailto:${master.email}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-200 transition-colors"
                >
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <div className="truncate">
                    <span className="block text-[10px] text-slate-400">Official Email:</span>
                    <strong className="text-white truncate block">{master.email}</strong>
                  </div>
                </a>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-colors"
          >
            Close Profile
          </button>
        </div>

      </div>
    </div>
  );
};
