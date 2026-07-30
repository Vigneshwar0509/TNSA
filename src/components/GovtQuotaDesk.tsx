import React from 'react';
import { Language } from '../types';
import { TNGovtEmblem, TSCLogo } from './Logos';
import { FileText, Download, Award, ShieldCheck, GraduationCap, Briefcase, CheckCircle, ExternalLink, Sparkles } from 'lucide-react';

interface GovtQuotaDeskProps {
  currentLang: Language;
}

export const GovtQuotaDesk: React.FC<GovtQuotaDeskProps> = ({ currentLang }) => {
  const govtOrders = [
    {
      goNo: 'G.O. Ms No. 102 / YWSD',
      date: '14 May 2021',
      title: 'Recognition of Silambam as Official Tamil Nadu State Heritage Sport',
      titleTamil: 'சிலம்பக் கலை தமிழ்நாட்டின் மாநில பாரம்பரிய விளையாட்டாக அதிகாரப்பூர்வ அங்கீகாரம்',
      desc: 'Sanctions Silambam athletes for 3% Sports Quota reservation in Tamil Nadu Engineering Admissions (TNEA), Medical Seats & Arts Colleges.',
      fileSize: '1.2 MB PDF'
    },
    {
      goNo: 'G.O. Ms No. 45 / SDAT',
      date: '28 August 2023',
      title: 'Implementation of Silambam Dan Belt Accreditation in Public Service (TNPSC)',
      titleTamil: 'தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையத்தில் சிலம்ப வீரர்களுக்கான முன்னுரிமை',
      desc: 'Extends sports quota weightage marks for Silambam State Championship medalists in Police Constable, Forest Guard, and TNPSC Group IV recruitments.',
      fileSize: '890 KB PDF'
    },
    {
      goNo: 'G.O. Ms No. 88 / Higher Edu',
      date: '02 January 2025',
      title: 'Annual SDAT Cash Awards & International Tournament Sponsorship Scheme',
      titleTamil: 'சர்வதேச மற்றும் தேசியப் போட்டிகளில் பதக்கம் வெல்லும் சிலம்ப வீரர்களுக்கு ரொக்கப் பரிசு',
      desc: 'Provides ₹3 Lakhs cash prize for Gold medalists in All-India Silambam Championships & ECOSOC UN recognized International Meets.',
      fileSize: '2.1 MB PDF'
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Title Header Card */}
      <div className="bg-[#700000] text-white p-6 md:p-8 rounded-2xl border-2 border-[#facc15]/40 shadow-2xl space-y-4 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none">
          <TNGovtEmblem size={300} />
        </div>

        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#facc15] text-[#700000] text-xs font-black uppercase tracking-widest rounded-full shadow">
            <GraduationCap className="w-4 h-4 text-[#700000]" />
            <span>Government Quota & Policy Desk</span>
          </div>

          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight font-serif text-white">
            {currentLang === 'ta'
              ? 'தமிழ்நாடு அரசு 3% விளையாட்டு இடஒதுக்கீடு & அரசாணைகள் (G.O.)'
              : 'Tamil Nadu Govt 3% Sports Quota & Official Orders (G.O.)'}
          </h2>

          <p className="text-xs md:text-sm text-[#fefce8]/90 font-serif max-w-3xl leading-relaxed">
            Silambam practitioners certified by the Tamil Nadu Silambam Committee are officially eligible for direct 3% Sports Quota seats in Anna University TNEA admissions, Medical colleges, and recruitment in TNPSC public service jobs.
          </p>
        </div>
      </div>

      {/* Benefits Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Pillar 1: College Admissions */}
        <div className="bg-white text-slate-900 rounded-2xl border-2 border-[#800000] p-6 shadow-xl space-y-4 font-serif">
          <div className="flex items-center gap-3 border-b-2 border-[#800000] pb-3">
            <div className="p-3 bg-[#fefce8] border border-[#facc15] rounded-xl text-[#700000]">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold uppercase text-[#800000] tracking-tight">
                Higher Education Admissions (TNEA & Medical)
              </h3>
              <p className="text-xs font-bold text-slate-600">3% Reservation Category in College Admissions</p>
            </div>
          </div>

          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span><strong>Anna University TNEA Engineering:</strong> Direct allotment under Sports Quota counselling for District & State Silambam medalists.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span><strong>Arts, Science & Agriculture Universities:</strong> Reserved seats across all Tamil Nadu Government and Aided Institutions.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span><strong>SDAT Sports Hostel Scholarship:</strong> Free education, boarding, and expert coaching for junior champions.</span>
            </li>
          </ul>
        </div>

        {/* Pillar 2: Government Employment */}
        <div className="bg-white text-slate-900 rounded-2xl border-2 border-[#800000] p-6 shadow-xl space-y-4 font-serif">
          <div className="flex items-center gap-3 border-b-2 border-[#800000] pb-3">
            <div className="p-3 bg-[#fefce8] border border-[#facc15] rounded-xl text-[#700000]">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold uppercase text-[#800000] tracking-tight">
                Public Sector Recruitment (TNPSC & Police)
              </h3>
              <p className="text-xs font-bold text-slate-600">Priority Weightage in Public Service Commission</p>
            </div>
          </div>

          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span><strong>TN Police & Uniformed Services (TNUSRB):</strong> Special preference marks for Silambam Black Belt & Dan certificate holders.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span><strong>TNPSC Group I, II & IV Examinations:</strong> Priority selection for state athletes in Sports Quota category.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span><strong>Forest Department & Transport Corporations:</strong> Annual recruitment quota for national championship winners.</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Official Government Orders (G.O.) Download List */}
      <div className="bg-white rounded-2xl border-2 border-[#800000] p-6 md:p-8 shadow-xl space-y-4 font-serif">
        <div className="flex items-center justify-between border-b-2 border-[#800000] pb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-6 h-6 text-[#800000]" />
            <h3 className="text-xl font-extrabold uppercase text-[#800000] tracking-tight">
              Official Government Gazette Notifications (G.O. Circulars)
            </h3>
          </div>
          <span className="text-xs font-bold bg-[#fefce8] text-[#700000] border border-[#facc15] px-3 py-1 rounded">
            Official Archives
          </span>
        </div>

        <div className="space-y-4">
          {govtOrders.map((go, i) => (
            <div
              key={i}
              className="bg-slate-50 p-4 rounded-xl border border-slate-200 hover:border-[#800000] transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-[#800000] text-[#fef08a] font-mono text-[11px] font-bold rounded">
                    {go.goNo}
                  </span>
                  <span className="text-xs font-bold text-slate-500">{go.date}</span>
                </div>

                <h4 className="text-sm font-black text-slate-900 uppercase">{go.title}</h4>
                <p className="text-xs font-bold text-[#800000] italic">{go.titleTamil}</p>
                <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">{go.desc}</p>
              </div>

              <button
                onClick={() => alert(`Downloading official Gazette G.O. PDF: "${go.title}" (${go.fileSize})`)}
                className="px-4 py-2 bg-[#800000] hover:bg-[#600000] text-white font-bold text-xs uppercase tracking-wider rounded shadow flex items-center gap-2 shrink-0"
              >
                <Download className="w-3.5 h-3.5 text-[#facc15]" />
                <span>Download Gazette ({go.fileSize})</span>
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
