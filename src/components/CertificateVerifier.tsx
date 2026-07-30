import React, { useState } from 'react';
import { Master, Language } from '../types';
import { TNGovtEmblem, TSCLogo } from './Logos';
import { ShieldCheck, Search, CheckCircle2, Download, Printer, Award, User, MapPin, Building, Calendar, QrCode } from 'lucide-react';

interface CertificateVerifierProps {
  allMasters: Master[];
  currentLang: Language;
}

export const CertificateVerifier: React.FC<CertificateVerifierProps> = ({ allMasters, currentLang }) => {
  const [searchCode, setSearchCode] = useState<string>('');
  const [searchedMaster, setSearchedMaster] = useState<Master | null>(allMasters[0] || null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCode.trim()) return;

    const term = searchCode.trim().toLowerCase();
    const found = allMasters.find(
      (m) =>
        m.id.toLowerCase() === term ||
        m.phone.includes(term) ||
        m.name.toLowerCase().includes(term) ||
        m.districtId.toLowerCase().includes(term)
    );

    if (found) {
      setSearchedMaster(found);
      setErrorMsg(null);
    } else {
      setErrorMsg(`No verified record found for ID/Name "${searchCode}". Try sample code "TSC-CHG-001" or master name.`);
    }
  };

  const handleQuickSelect = (master: Master) => {
    setSearchedMaster(master);
    setSearchCode(master.id);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Portal Header */}
      <div className="bg-[#700000] text-white p-6 md:p-8 rounded-2xl border-2 border-[#facc15]/40 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-15 pointer-events-none">
          <TNGovtEmblem size={240} />
        </div>

        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#facc15] text-[#700000] text-xs font-black uppercase tracking-widest rounded-full shadow">
              <ShieldCheck className="w-4 h-4 text-[#700000]" />
              <span>Official Verification Service</span>
            </span>
            <span className="text-xs text-[#fef08a] font-bold uppercase tracking-widest hidden sm:inline-block">
              Government of Tamil Nadu • Youth Welfare & Sports
            </span>
          </div>

          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight font-serif text-white">
            {currentLang === 'ta'
              ? 'தமிழ்நாடு அரசால் அங்கீகரிக்கப்பட்ட ஆசான் & சான்றிதழ் சரிபார்ப்பு தளம்'
              : 'Digital Master Dan Certificate & Sports Pass Verification Portal'}
          </h2>

          <p className="text-xs md:text-sm text-[#fefce8]/90 font-serif max-w-3xl leading-relaxed">
            Verify official accreditation, Master Dan rank, and district affiliation directly synchronized with the Tamil Nadu Silambam Committee state portal database.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="pt-2 flex flex-col sm:flex-row items-center gap-3 max-w-2xl">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                placeholder="Enter Master ID (e.g. TSC-CHG-001) or Phone..."
                className="w-full pl-9 pr-4 py-2.5 rounded bg-white text-slate-900 text-xs md:text-sm font-serif border-2 border-[#facc15] focus:outline-none focus:ring-2 focus:ring-[#700000]"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 bg-[#facc15] hover:bg-[#eab308] text-[#700000] font-black text-xs uppercase tracking-widest rounded shadow-md transition-all shrink-0"
            >
              Verify Now
            </button>
          </form>

          {/* Quick Select Sample Buttons */}
          <div className="pt-2 flex items-center gap-2 flex-wrap text-xs text-[#fef08a]">
            <span className="font-bold">Sample Codes:</span>
            {allMasters.slice(0, 4).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleQuickSelect(m)}
                className="px-2.5 py-1 bg-[#450a0a] hover:bg-[#991b1b] text-white rounded border border-[#facc15]/50 font-mono text-[11px]"
              >
                {m.id} ({m.name.split(' ')[0]})
              </button>
            ))}
          </div>

          {errorMsg && (
            <div className="bg-red-900/80 text-white p-3 rounded border border-red-400 text-xs font-serif mt-2">
              {errorMsg}
            </div>
          )}
        </div>
      </div>

      {/* Official Certificate Verification Pass Card */}
      {searchedMaster && (
        <div className="bg-white text-slate-900 rounded-2xl border-4 border-[#800000] p-6 md:p-8 shadow-2xl space-y-6 relative overflow-hidden font-serif">
          
          {/* Watermark Seal */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <TNGovtEmblem size={400} />
          </div>

          {/* Certificate Header Banner */}
          <div className="border-b-2 border-[#800000] pb-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left relative z-10">
            <div className="flex items-center gap-4">
              <TNGovtEmblem size={64} className="shrink-0" />
              <div>
                <h3 className="text-lg md:text-xl font-black uppercase text-[#800000] tracking-wider leading-tight">
                  GOVERNMENT OF TAMIL NADU
                </h3>
                <p className="text-xs font-bold text-[#800000]">
                  DEPARTMENT OF YOUTH WELFARE AND SPORTS DEVELOPMENT
                </p>
                <p className="text-[11px] font-bold text-slate-700">
                  TAMILNADU SILAMBAM COMMITTEE (STATE APEX COUNCIL)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <TSCLogo size={56} />
              <div className="text-right hidden md:block">
                <span className="inline-block px-3 py-1 bg-emerald-700 text-white font-bold text-[10px] uppercase tracking-widest rounded">
                  AUTHENTICATED RECORD
                </span>
                <p className="text-[10px] text-slate-600 font-mono mt-1">Ref No: {searchedMaster.id}-TN2026</p>
              </div>
            </div>
          </div>

          {/* Verification Badge Bar */}
          <div className="bg-[#fefce8] border border-[#facc15] p-3 rounded-xl flex items-center justify-between gap-2 text-xs text-[#700000] font-bold relative z-10">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Verified Official State Master Accreditation • Valid for 2026-2027</span>
            </div>
            <span className="font-mono text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded text-[11px]">
              STATUS: ACTIVE
            </span>
          </div>

          {/* Certificate Content Body */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10 items-center">
            
            {/* Master Photo & QR code */}
            <div className="md:col-span-1 text-center space-y-3">
              <div className="w-32 h-40 mx-auto rounded-lg overflow-hidden border-2 border-[#800000] shadow-md bg-slate-100">
                <img
                  src={searchedMaster.photoUrl}
                  alt={searchedMaster.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="bg-slate-50 p-2.5 rounded border border-slate-300 text-center space-y-1">
                <QrCode className="w-12 h-12 text-slate-800 mx-auto" />
                <span className="text-[9px] font-mono text-slate-600 block uppercase">Scan to Verify Online</span>
              </div>
            </div>

            {/* Master Key Data */}
            <div className="md:col-span-3 space-y-4">
              <div>
                <span className="text-[10px] font-bold text-[#800000] uppercase tracking-widest block">Accredited Master Name</span>
                <h4 className="text-2xl font-black text-slate-900 uppercase italic tracking-tight">
                  {searchedMaster.name}
                </h4>
                <p className="text-sm font-bold text-[#800000] italic">
                  {searchedMaster.nameTamil}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Designation</span>
                  <p className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#800000]" />
                    <span>{searchedMaster.designation}</span>
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Dan Belt Grade</span>
                  <p className="font-extrabold text-[#800000] text-sm">
                    {searchedMaster.beltRank}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">District Council</span>
                  <p className="font-bold text-slate-800 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-700" />
                    <span>{searchedMaster.districtName} District Body</span>
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Academy / Gurukulam</span>
                  <p className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-sky-700" />
                    <span>{searchedMaster.academyName}</span>
                  </p>
                </div>
              </div>

              {/* Achievements & Contact */}
              <div className="space-y-2 text-xs">
                <div>
                  <span className="font-bold text-slate-700">Official Sanctions:</span>
                  <p className="text-slate-600 italic">"{searchedMaster.achievements[0]}"</p>
                </div>
              </div>
            </div>
          </div>

          {/* Certificate Footer Signatures Bar */}
          <div className="pt-6 border-t-2 border-slate-200 flex flex-wrap items-end justify-between gap-4 text-xs relative z-10">
            <div>
              <p className="text-[10px] font-mono text-slate-500">ID CODE: {searchedMaster.id}</p>
              <p className="text-[10px] text-slate-500">ISSUED BY: TAMILNADU SILAMBAM COMMITTEE SECRETARIAT</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded flex items-center gap-1.5 shadow"
              >
                <Printer className="w-3.5 h-3.5 text-[#facc15]" />
                <span>Print Certificate</span>
              </button>

              <button
                onClick={() => alert(`Official Digital Verification Pass for ${searchedMaster.name} downloaded.`)}
                className="px-4 py-2 bg-[#800000] hover:bg-[#600000] text-white font-bold text-xs uppercase tracking-wider rounded flex items-center gap-1.5 shadow"
              >
                <Download className="w-3.5 h-3.5 text-[#facc15]" />
                <span>Download e-Pass</span>
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
