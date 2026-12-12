import React, { useState } from 'react';
import { TSCLogo } from './Logos';
import { Language } from '../types';
import { Search, Globe, Menu, X, Shield, Users, Trophy, BookOpen, Award, Sparkles, ShieldCheck } from 'lucide-react';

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
    if (id !== 'districts') onSelectDistrict(null);
    setMobileMenuOpen(false);
  };

  const renderNavItems = () => navItems.map((item) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id && !selectedDistrictId;
    return (
      <button
        key={item.id}
        onClick={() => handleNavClick(item.id)}
        className={`flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold transition-colors ${
          isActive
            ? 'bg-[#d58b43] text-[#17374a]'
            : 'text-[#e9e1d1]/75 hover:bg-white/10 hover:text-white'
        }`}
      >
        <Icon className="h-4 w-4" />
        <span>{currentLang === 'ta' ? item.labelTamil : item.label}</span>
      </button>
    );
  });

  return (
    <header className="relative z-50 border-b border-white/10 bg-[#153e55] text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-8">
        <button
          onClick={() => handleNavClick('home')}
          className="group flex min-w-0 items-center gap-3 text-left"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f2e9d8] p-1 shadow-md ring-1 ring-white/20 transition-transform group-hover:scale-105">
            <TSCLogo className="h-10 w-10" />
          </span>
          <span className="min-w-0">
            <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-[#d9a36a]">
              Tamil Martial Heritage
            </span>
            <span className="block text-sm font-bold leading-tight tracking-wide text-[#fffaf0] sm:text-base">
              {currentLang === 'ta' ? 'தமிழ்நாடு சிலம்பம் கமிட்டி' : 'Tamil Nadu Silambam Committee'}
            </span>
          </span>
        </button>

        <div className="flex w-full items-center gap-2 sm:w-auto sm:flex-1 sm:justify-end">
          <label className="relative min-w-0 flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#d9a36a]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={currentLang === 'ta' ? 'மாவட்டங்கள், ஆசான்களைத் தேடுக...' : 'Search districts, masters, clubs...'}
              className="w-full rounded-full border border-white/15 bg-white/10 py-2 pl-9 pr-9 text-xs text-white outline-none transition placeholder:text-white/45 focus:border-[#d9a36a] focus:bg-white/15 focus:ring-2 focus:ring-[#d9a36a]/20"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-white/60 hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </label>

          <button
            onClick={() => onLanguageChange(currentLang === 'en' ? 'ta' : 'en')}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#d9a36a]/50 px-3 py-2 text-xs font-semibold text-[#f4d5ad] transition hover:bg-[#d9a36a] hover:text-[#17374a]"
            title="Switch Language / மொழியை மாற்றவும்"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{currentLang === 'en' ? 'தமிழ்' : 'English'}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <nav className="hidden border-t border-white/10 bg-[#10364b] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 md:px-8">
          <div className="flex min-w-0 items-center gap-1 overflow-x-auto">{renderNavItems()}</div>
          {selectedDistrictId && (
            <button
              onClick={() => {
                onSelectDistrict(null);
                setActiveTab('districts');
              }}
              className="shrink-0 rounded-full border border-[#d9a36a]/50 px-3 py-2 text-xs font-semibold text-[#f4d5ad] transition hover:bg-[#d9a36a] hover:text-[#17374a]"
            >
              ← Back to 14 Districts
            </button>
          )}
        </div>
      </nav>

      {mobileMenuOpen && (
        <nav className="border-t border-white/10 bg-[#10364b] px-4 py-3 lg:hidden">
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">{renderNavItems()}</div>
          {selectedDistrictId && (
            <button
              onClick={() => {
                onSelectDistrict(null);
                setActiveTab('districts');
                setMobileMenuOpen(false);
              }}
              className="mt-2 w-full rounded-full border border-[#d9a36a]/50 px-3 py-2 text-left text-xs font-semibold text-[#f4d5ad]"
            >
              ← Back to 14 Districts
            </button>
          )}
        </nav>
      )}
    </header>
  );
};
