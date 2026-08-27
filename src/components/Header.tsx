import React, { useState } from 'react';
import { EcosocUnLogo, ISCLogo, SAILogo, TSCLogo, TNGovtEmblem } from './Logos';
import { Language } from '../types';
import { Search, Globe, Menu, X, Shield, Users, Trophy, BookOpen, Award, Sparkles, ShieldCheck, GraduationCap, BellRing } from 'lucide-react';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedDistrictId: string | null;
  onSelectDistrict: (districtId: string | null) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  selectedDistrictId,
  onSelectDistrict
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', labelTamil: 'முகப்பு', icon: Shield },
    { id: 'districts', label: '14 Districts', labelTamil: '14 மாவட்டங்கள்', icon: Users },
    { id: 'verify', label: 'Pass Verification', labelTamil: 'சான்றிதழ் சரிபார்ப்பு', icon: ShieldCheck },
    { id: 'masters', label: 'Master Directory', labelTamil: 'ஆசான்கள் விபரம்', icon: Award },
    { id: 'weapons', label: 'Silambam Art', labelTamil: 'சிலம்பக் கலை', icon: BookOpen },
    { id: 'leadership', label: 'State Board', labelTamil: 'மாநிலக் குழு', icon: Sparkles },
    { id: 'tournaments', label: 'Tournaments', labelTamil: 'போட்டிகள்', icon: Trophy },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    if (id !== 'districts') {
      onSelectDistrict(null);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-[#700000] text-white font-serif shadow-xl">
      {/* 1. Official Government Thin Top Strip */}
      <div className="bg-[#450a0a] px-4 py-1 text-xs border-b border-[#facc15]/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: Official Government Seal Header */}
          <div className="flex items-center gap-2 text-[#fef08a] font-bold tracking-wide text-[11px]">
            <TNGovtEmblem size={18} />
            {/* <span className="uppercase tracking-wider">
              {currentLang === 'ta'
                ? 'தமிழ்நாடு அரசு • இளைஞர் நலன் மற்றும் விளையாட்டு மேம்பாட்டுத் துறை'
                : 'GOVERNMENT OF TAMIL NADU • YOUTH WELFARE & SPORTS DEVELOPMENT'}
            </span> */}
          </div>

          {/* Right: Compact Badges & Language Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 text-[10px] text-[#fef08a]/80 font-bold uppercase tracking-wider">
              {/* <span>SDAT</span> • <span>SAI INDIA</span> • <span>ISC WORLD</span> • <span>ECOSOC UN</span> */}
            </div>

            <button
              onClick={() => onLanguageChange(currentLang === 'en' ? 'ta' : 'en')}
              className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#facc15] hover:bg-[#eab308] text-[#700000] font-black text-[11px] uppercase tracking-wider shadow transition-all"
              title="Switch Language / மொழியை மாற்றவும்"
            >
              <Globe className="w-3.5 h-3.5 text-[#700000]" />
              <span>{currentLang === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Header Branding & Integrated Search */}
      <div className="max-w-7xl mx-auto px-4 py-2.5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Logo & Title Branding */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="p-1 bg-white rounded-full shadow border-2 border-[#facc15] transition-transform group-hover:scale-105 shrink-0">
              <TNGovtEmblem className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <div className="p-1 bg-white/10 rounded-full shadow border border-[#facc15]/40 hidden sm:block shrink-0">
              <TSCLogo className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <div>
              <h1 className="text-base md:text-xl font-black tracking-wider text-[#facc15] uppercase leading-tight">
                {currentLang === 'ta' ? 'தமிழ்நாடு சிலம்பம் கமிட்டி' : 'Tamil Nadu Silambam Committee'}
              </h1>
              {/* <p className="text-[11px] font-bold text-white italic">
                {currentLang === 'ta'
                  ? 'மாநில அதிகாரப்பூர்வ தலைமை நிர்வாகக் குழு'
                  : 'Official State Governing Body for Silambam Martial Arts'}
              </p> */}
            </div>
          </button>

          {/* Integrated Search Input Box */}
          <div className="w-full md:w-80 relative">
            <Search className="w-3.5 h-3.5 absolute left-3 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                currentLang === 'ta'
                  ? 'தேடுக (14 மாவட்டங்கள், ஆசான்கள்)...'
                  : 'Search 14 districts, masters, clubs...'
              }
              className="w-full pl-8 pr-8 py-1.5 text-xs rounded-full bg-white text-slate-900 placeholder-slate-500 border border-[#facc15] focus:outline-none focus:ring-2 focus:ring-[#facc15] shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-black text-[10px] font-bold uppercase"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Slender Gazette Circular Ticker */}
        {/* <div className="mt-2 bg-[#450a0a] border border-[#facc15]/30 rounded px-2 py-1 flex items-center gap-2 overflow-hidden text-xs"> */}
          {/* <div className="bg-[#facc15] text-[#700000] font-black px-2 py-0.5 rounded text-[10px] uppercase tracking-wider shrink-0 flex items-center gap-1">
            <BellRing className="w-3 h-3 text-[#700000] animate-pulse" />
            <span>Govt Circulars</span>
          </div> */}
          {/* <div className="overflow-hidden whitespace-nowrap w-full"> */}
            {/* <div className="inline-block animate-marquee text-[#fef08a] font-medium text-[11px] space-x-6"> */}
              {/* <span>📜 G.O. Ms No. 102: Sports Quota Reservation for Silambam Athletes in TNEA Engineering Counselling.</span> */}
              {/* <span>• 🥋 Annual Master Dan Grading Examination Registrations open across 14 Districts.</span> */}
              {/* <span>• 🏆 Tamil Nadu State Championship 2026 sanction list released.</span> */}
            {/* </div> */}
          {/* </div> */}
        {/* </div> */}
      </div>

      {/* 3. Clean Sticky Main Navigation Menu Bar */}
      <div className="sticky top-0 z-50 bg-[#5c0000] border-t border-b-2 border-[#facc15] shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-1 flex items-center justify-between">
          
          {/* Desktop Navigation Links (Single Clean Horizontal Row) */}
          <nav className="hidden lg:flex items-center justify-between w-full">
            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id && !selectedDistrictId;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px] font-bold uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-[#facc15] text-[#700000] font-extrabold shadow-sm'
                          : 'text-[#fef08a] hover:text-white hover:bg-[#450a0a]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#700000]' : 'text-[#facc15]'}`} />
                    <span>{currentLang === 'ta' ? item.labelTamil : item.label}</span>
                  </button>
                );
              })}
            </div>

            {selectedDistrictId && (
              <button
                onClick={() => {
                  onSelectDistrict(null);
                  setActiveTab('districts');
                }}
                className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded bg-[#facc15] text-[#700000] hover:bg-white transition-colors shadow"
              >
                <span>← Back to 14 Districts</span>
              </button>
            )}
          </nav>

          {/* Mobile Header Control */}
          <div className="lg:hidden flex items-center justify-between w-full py-1">
            <div className="flex items-center gap-2">
              <TNGovtEmblem size={20} />
              <span className="text-xs font-black text-[#facc15] uppercase tracking-wider">
                TN Silambam Committee
              </span>
            </div>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#facc15] text-[#700000] font-black text-xs uppercase tracking-wider shadow"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#450a0a] border-t border-[#facc15]/40 px-4 py-3 space-y-1 animate-in slide-in-from-top-2 duration-200">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id && !selectedDistrictId;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-[#facc15] text-[#700000] shadow-sm'
                      : 'text-[#fef08a] hover:bg-[#700000]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[#facc15]" />
                    <span>{currentLang === 'ta' ? item.labelTamil : item.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};


