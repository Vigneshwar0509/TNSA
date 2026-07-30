import React from 'react';
import { Language, District } from '../types';
import { TSCLogo, SAILogo, ISCLogo, EcosocUnLogo } from './Logos';
import { ShieldCheck, MapPin, Phone, Mail, Globe } from 'lucide-react';

interface FooterProps {
  currentLang: Language;
  districts: District[];
  onSelectDistrict: (districtId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, districts, onSelectDistrict }) => {
  return (
    <footer className="bg-[#0c0c0c] text-slate-300 border-t border-orange-900/30 mt-16 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 space-y-12">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <TSCLogo size={44} />
              <div>
                <h3 className="text-lg font-bold text-white uppercase italic tracking-tight font-serif leading-tight">
                  Tamil Nadu Silambam Council
                </h3>
                <p className="text-xs font-bold text-orange-500/80 font-serif italic">
                  தமிழ்நாடு சிலம்பம் கமிட்டி
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-serif">
              Official state apex body governing traditional Silambam martial art sports, master Dan certification, and 14 district associations in Tamil Nadu.
            </p>

            {/* 4 Logos Bar */}
            <div className="flex items-center gap-2 pt-2">
              <TSCLogo size={24} />
              <SAILogo size={24} />
              <ISCLogo size={24} />
              <EcosocUnLogo size={24} />
            </div>
          </div>

          {/* Quick Links: 14 Districts Column 1 */}
          <div>
            <h4 className="text-xs font-bold text-orange-500 uppercase tracking-[0.2em] mb-3 font-serif">
              Districts (1 - 7)
            </h4>
            <ul className="space-y-1.5 text-xs font-serif">
              {districts.slice(0, 7).map((d) => (
                <li key={d.id}>
                  <button
                    onClick={() => onSelectDistrict(d.id)}
                    className="hover:text-orange-400 text-slate-300 transition-colors flex items-center gap-1 uppercase tracking-wider"
                  >
                    <span>{d.name} Council</span>
                    <span className="text-[10px] text-slate-500 font-normal">({d.nameTamil})</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links: 14 Districts Column 2 */}
          <div>
            <h4 className="text-xs font-bold text-orange-500 uppercase tracking-[0.2em] mb-3 font-serif">
              Districts (8 - 14)
            </h4>
            <ul className="space-y-1.5 text-xs font-serif">
              {districts.slice(7, 14).map((d) => (
                <li key={d.id}>
                  <button
                    onClick={() => onSelectDistrict(d.id)}
                    className="hover:text-orange-400 text-slate-300 transition-colors flex items-center gap-1 uppercase tracking-wider"
                  >
                    <span>{d.name} Council</span>
                    <span className="text-[10px] text-slate-500 font-normal">({d.nameTamil})</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Secretariat Contact */}
          <div className="space-y-3 text-xs font-serif">
            <h4 className="text-xs font-bold text-orange-500 uppercase tracking-[0.2em] font-serif">
              State Secretariat
            </h4>
            
            <div className="flex items-start gap-2 text-slate-300">
              <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span>Jawaharlal Nehru Indoor Stadium Complex, Periamet, Chennai, Tamil Nadu 600003</span>
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Phone className="w-4 h-4 text-orange-500 shrink-0" />
              <span>+91 98400 11223 / +91 98401 33445</span>
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Mail className="w-4 h-4 text-orange-400 shrink-0" />
              <span>contact@tn-silambam.org</span>
            </div>
          </div>

        </div>

        {/* Bottom Legal Copyright Row */}
        <div className="pt-8 border-t border-orange-900/20 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-orange-200/40 font-serif">
          <p>© 2026 TamilNadu Silambam Committee (TSC). All Rights Reserved.</p>
          <p className="text-[11px] text-orange-200/50">
            Affiliated to Silambam Association of India (SAI) & International Silambam Committee (ISC) • ECOSOC UN Consultative Status
          </p>
        </div>

      </div>
    </footer>
  );
};
