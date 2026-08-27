import React from 'react';
import { Language } from '../types';
import { AFFILIATIONS } from '../data/committeeData';
import { TSCLogo, SAILogo, ISCLogo, EcosocUnLogo, TNGovtEmblem } from './Logos';
import { ShieldCheck, Award, Phone, Mail, Building, MapPin, CheckCircle2 } from 'lucide-react';

interface StateExecutiveProps {
  currentLang: Language;
}

export const StateExecutive: React.FC<StateExecutiveProps> = ({ currentLang }) => {
  const stateLeaders = [
    { name: 'J. Rajini', nameTamil: '', role: 'State Secretary (Thiruvallur)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'S.S. Mohanasundram', nameTamil: '', role: 'National 1st Vice President (SAI) - Erode', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'S. Raja', nameTamil: '', role: 'National Joint Secretary (SAI) - Thiruvallur', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'N. Sangeetha', nameTamil: '', role: 'National 2nd Vice President (SAI) - Thiruvallur', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'S.S. Kajindhiran', nameTamil: '', role: 'State Joint Secretary (Namakkal)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'M. Karthikeyan', nameTamil: '', role: 'State Joint Secretary (Karur)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'Dr. R. Hemalatha', nameTamil: '', role: 'State Joint Secretary (Salem)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'V. K. Packiaraj', nameTamil: '', role: 'Technical Director (ISC/SAI/TSC) - Madurai', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'R. Surya', nameTamil: '', role: 'State Vice-President (Chengalpattu)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'M. Baskar', nameTamil: '', role: 'Tournament Director (SAI) - Thiruvallur', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'S. Devanand', nameTamil: '', role: 'State Joint Secretary (Salem)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'P. Balamurugan', nameTamil: '', role: 'State President (Sivakasi)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'B. Hari Hara Manickam', nameTamil: '', role: 'State Joint Secretary (Sivakasi)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'R. Sasikumar', nameTamil: '', role: 'State Joint Secretary (Nilgiri)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'S. Rubesh', nameTamil: '', role: 'State Joint Secretary (Chennai)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'SS Kothul Alam', nameTamil: '', role: 'State Joint Secretary (Tirunelveli)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'S. Sriraman', nameTamil: '', role: 'State Joint Secretary (Kanchipuram)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'Ashmitha', nameTamil: '', role: 'Member (Kanchipuram)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'G. Manikandan', nameTamil: '', role: 'Member', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'Dr. Thiyagu Nagaraj', nameTamil: '', role: 'State Treasurer (Coimbatore)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
    { name: 'M.S. Raja', nameTamil: '', role: 'Disciplinary Commission President (SAI)', roleTamil: '', rank: '', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80', phone: '', email: '' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300 font-serif">
      
      {/* Header */}
      <div className="bg-[#700000] text-white p-6 md:p-8 rounded-2xl border-2 border-[#facc15] shadow-2xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#facc15] text-[#700000] text-xs font-black uppercase tracking-widest mb-2 rounded shadow">
          <TNGovtEmblem size={16} />
          <span>Apex State Governing Committee</span>
        </div>
        <h2 className="text-2xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
          {currentLang === 'ta' ? 'தமிழ்நாடு சிலம்பம் கமிட்டி மாநில நிர்வாகிகள்' : 'Tamil Nadu Silambam Committee Executive Officers'}
        </h2>
        <p className="text-xs md:text-sm text-[#fefce8]/90 mt-2 max-w-2xl">
          Leading the administration, 14 district council affiliations, tournament sanctioning, referee Dan accreditation, and sports quota policies under SDAT, SAI & ECOSOC UN.
        </p>
      </div>

      {/* State Leaders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stateLeaders.map((leader, i) => (
          <div key={i} className="bg-white rounded-2xl border-2 border-[#800000] p-5 space-y-4 text-center group hover:border-[#facc15] shadow-lg transition-all">
            <div className="w-24 h-28 mx-auto rounded-lg overflow-hidden border-2 border-[#800000] shadow bg-slate-100">
              <img src={leader.photo} alt={leader.name} className="w-full h-full object-cover object-top" referrerPolicy="no-referrer" />
            </div>

            <div>
              <span className="inline-block px-2.5 py-0.5 rounded bg-[#700000] text-[#facc15] text-[10px] font-black uppercase tracking-wider mb-1">
                {currentLang === 'ta' ? leader.roleTamil : leader.role}
              </span>
              <h3 className="text-base font-black text-[#700000] tracking-tight uppercase">{leader.name}</h3>
              <p className="text-xs font-bold text-amber-900 italic">{leader.nameTamil}</p>
              <p className="text-xs text-slate-600 font-bold uppercase tracking-wider mt-1">{leader.rank}</p>
            </div>

            <div className="pt-3 border-t border-slate-200 text-xs space-y-1 text-slate-700 font-semibold">
              <p className="truncate"><strong className="text-[#700000]">Tel:</strong> {leader.phone}</p>
              <p className="truncate"><strong className="text-[#700000]">Email:</strong> {leader.email}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Affiliation Bodies Grid */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border-2 border-[#800000] shadow-xl space-y-4 text-slate-900">
        <div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#700000] font-black block mb-1">Official Accreditations</span>
          <h3 className="text-2xl font-black text-[#700000] uppercase italic">National & International Affiliations</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {AFFILIATIONS.map((aff) => (
            <div key={aff.id} className="bg-[#fefce8] p-5 rounded-xl border border-[#facc15] space-y-3">
              <div className="flex items-center gap-3">
                {aff.logoType === 'TSC' && <TSCLogo size={36} />}
                {aff.logoType === 'SAI' && <SAILogo size={36} />}
                {aff.logoType === 'ISC' && <ISCLogo size={36} />}
                {aff.logoType === 'ECOSOC' && <EcosocUnLogo size={36} />}
                <div>
                  <h4 className="text-sm font-black text-[#700000] uppercase tracking-tight italic">{aff.shortName}</h4>
                  <span className="text-[10px] text-[#700000] font-bold uppercase tracking-widest">{aff.badge}</span>
                </div>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{aff.description}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

