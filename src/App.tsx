import React, { useState, useEffect } from 'react';
import { Language, District, Master } from './types';
import { INITIAL_DISTRICTS } from './data/districtsData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { DistrictGrid } from './components/DistrictGrid';
import { DistrictDetail } from './components/DistrictDetail';
import { MasterCard } from './components/MasterCard';
import { MasterDetailModal } from './components/MasterDetailModal';
import { AddMasterModal } from './components/AddMasterModal';
import { SilambamHistory } from './components/SilambamHistory';
import { StateExecutive } from './components/StateExecutive';
import { TournamentsView } from './components/TournamentsView';
import { CertificateVerifier } from './components/CertificateVerifier';
import { Footer } from './components/Footer';
import { Award, ShieldCheck, Users, Search } from 'lucide-react';

const LEGACY_CHENNAI_MASTER_IDS = new Set(['chn-m1', 'chn-m2', 'chn-m3']);

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMaster, setSelectedMaster] = useState<Master | null>(null);
  const [addMasterModalDistrictId, setAddMasterModalDistrictId] = useState<string | null>(null);
  const [showAddMasterForm, setShowAddMasterForm] = useState<boolean>(false);

  const DISTRICT_STORAGE_KEY = 'tsc_districts';
  const DISTRICT_STORAGE_VERSION_KEY = 'tsc_districts_version';
  const DISTRICT_STORAGE_VERSION = '4';

  // Load districts from localStorage or default.
  // In development, ignore stale saved district data to reflect source changes immediately.
  const [districts, setDistricts] = useState<District[]>(() => {
    try {
      if (import.meta.env.DEV) {
        localStorage.removeItem(DISTRICT_STORAGE_KEY);
        localStorage.removeItem(DISTRICT_STORAGE_VERSION_KEY);
        return INITIAL_DISTRICTS;
      }

      const saved = localStorage.getItem(DISTRICT_STORAGE_KEY);
      const savedVersion = localStorage.getItem(DISTRICT_STORAGE_VERSION_KEY);
      if (saved) {
        const savedDistricts = JSON.parse(saved) as District[];
        if (savedVersion === DISTRICT_STORAGE_VERSION) {
          return savedDistricts;
        }

        return INITIAL_DISTRICTS.map((initialDistrict) => {
          const savedDistrict = savedDistricts.find((district) => district.id === initialDistrict.id);
          if (!savedDistrict) return initialDistrict;

          const savedMasters = savedDistrict.masters.filter(
            (master) => initialDistrict.id !== 'chennai' || !LEGACY_CHENNAI_MASTER_IDS.has(master.id)
          );
          const savedMasterIds = new Set(savedMasters.map((master) => master.id));
          return {
            ...initialDistrict,
            ...savedDistrict,
            masters: [
              ...savedMasters,
              ...initialDistrict.masters.filter((master) => !savedMasterIds.has(master.id))
            ]
          };
        });
      }
    } catch (e) {
      console.error('Failed to load saved district data', e);
    }
    return INITIAL_DISTRICTS;
  });

  // Save districts state and keep the storage version in sync.
  useEffect(() => {
    try {
      localStorage.setItem(DISTRICT_STORAGE_KEY, JSON.stringify(districts));
      localStorage.setItem(DISTRICT_STORAGE_VERSION_KEY, DISTRICT_STORAGE_VERSION);
    } catch (e) {
      console.error('Failed to save district data', e);
    }
  }, [districts]);

  // Selected district object
  const activeDistrict = districts.find((d) => d.id === selectedDistrictId) || null;

  // Handler to select district
  const handleSelectDistrict = (districtId: string | null) => {
    setSelectedDistrictId(districtId);
    if (districtId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handler to add new master to state
  const handleAddMaster = (newMaster: Master) => {
    setDistricts((prevDistricts) =>
      prevDistricts.map((d) => {
        if (d.id === newMaster.districtId) {
          return {
            ...d,
            masters: [newMaster, ...d.masters],
            mastersCount: d.masters.length + 1
          };
        }
        return d;
      })
    );
  };

  // Flatten all masters across 14 districts for Master Directory view
  const allMasters = districts.flatMap((d) => d.masters);

  const filteredAllMasters = allMasters.filter((m) => {
    return (
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.nameTamil.includes(searchQuery) ||
      m.districtName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.designation.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-[#edf7fc] text-[#17374a] flex flex-col font-sans selection:bg-[#1f5874] selection:text-[#f2c08c]">
      
      {/* Top Main Navigation Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedDistrictId={selectedDistrictId}
        onSelectDistrict={handleSelectDistrict}
      />

      {/* Main Body Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 space-y-10 md:px-8 md:py-10">
        
        {/* VIEW 1: DISTRICT DETAIL VIEW (When a user clicks Chengalpattu, Chennai, etc.) */}
        {activeDistrict ? (
          <DistrictDetail
            district={activeDistrict}
            currentLang={currentLang}
            onBack={() => handleSelectDistrict(null)}
            onViewMasterDetails={setSelectedMaster}
            onOpenAddMaster={(distId) => {
              setAddMasterModalDistrictId(distId);
              setShowAddMasterForm(true);
            }}
          />
        ) : (
          <>
            {/* VIEW 2: HOME TAB */}
            {activeTab === 'home' && (
              <div className="space-y-12">
                <Hero
                  currentLang={currentLang}
                  districts={districts}
                  onSelectDistrict={handleSelectDistrict}
                  onExploreDistricts={() => setActiveTab('districts')}
                />

                {/* Featured 14 Districts Section */}
                <DistrictGrid
                  districts={districts}
                  currentLang={currentLang}
                  onSelectDistrict={handleSelectDistrict}
                  searchQuery={searchQuery}
                />
              </div>
            )}

            {/* VIEW 3: DISTRICTS TAB (14 Districts Grid) */}
            {activeTab === 'districts' && (
              <DistrictGrid
                districts={districts}
                currentLang={currentLang}
                onSelectDistrict={handleSelectDistrict}
                searchQuery={searchQuery}
              />
            )}

            {/* VIEW 3.5: CERTIFICATE VERIFICATION TAB */}
            {activeTab === 'verify' && (
              <CertificateVerifier
                allMasters={allMasters}
                currentLang={currentLang}
              />
            )}

            {/* VIEW 3.6: SPORTS QUOTA DESK TAB (removed) */}

            {/* VIEW 4: MASTER DIRECTORY TAB */}
            {activeTab === 'masters' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="bg-[#700000] text-white p-6 rounded-2xl border-2 border-[#facc15] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-serif">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#facc15] font-black block mb-1">State Registry</span>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
                      <ShieldCheck className="w-7 h-7 text-[#facc15]" />
                      <span>Certified Master Directory <span className="text-[#fef08a] italic">({allMasters.length})</span></span>
                    </h2>
                    <p className="text-xs md:text-sm text-[#fefce8]/80 mt-1">
                      Certified Grandmasters, District Presidents, Secretaries, and Coaches across all 14 Tamil Nadu districts.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setAddMasterModalDistrictId('chengalpattu');
                      setShowAddMasterForm(true);
                    }}
                    className="px-5 py-2.5 bg-[#facc15] hover:bg-[#eab308] text-[#700000] font-black text-xs uppercase tracking-widest rounded shadow-lg transition-all active:scale-95 shrink-0"
                  >
                    + Register Master
                  </button>
                </div>

                {/* All Masters Grid */}
                {filteredAllMasters.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredAllMasters.map((master) => (
                      <MasterCard
                        key={master.id}
                        master={master}
                        currentLang={currentLang}
                        onViewDetails={setSelectedMaster}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-12 text-center border-2 border-[#800000] space-y-2">
                    <Users className="w-12 h-12 text-[#800000]/50 mx-auto" />
                    <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider">No masters match query "{searchQuery}"</h3>
                  </div>
                )}
              </div>
            )}

            {/* VIEW 5: WEAPONS & HISTORY TAB */}
            {activeTab === 'weapons' && <SilambamHistory currentLang={currentLang} />}

            {/* VIEW 6: STATE BOARD TAB */}
            {activeTab === 'leadership' && <StateExecutive currentLang={currentLang} />}

            {/* VIEW 7: TOURNAMENTS TAB */}
            {activeTab === 'tournaments' && <TournamentsView currentLang={currentLang} />}
          </>
        )}

      </main>

      {/* Master Details Profile & Digital ID Modal */}
      {selectedMaster && (
        <MasterDetailModal
          master={selectedMaster}
          currentLang={currentLang}
          onClose={() => setSelectedMaster(null)}
        />
      )}

      {/* Add Master Modal Form */}
      {showAddMasterForm && (
        <AddMasterModal
          districts={districts}
          defaultDistrictId={addMasterModalDistrictId}
          currentLang={currentLang}
          onClose={() => setShowAddMasterForm(false)}
          onAddMaster={handleAddMaster}
        />
      )}

      {/* Footer */}
      <Footer
        currentLang={currentLang}
        districts={districts}
        onSelectDistrict={handleSelectDistrict}
      />

    </div>
  );
}
