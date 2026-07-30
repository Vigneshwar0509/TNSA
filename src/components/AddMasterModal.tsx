import React, { useState } from 'react';
import { Master, District, Language } from '../types';
import { X, ShieldCheck, User, Award, Phone, Mail, Building, Plus } from 'lucide-react';
import { TSCLogo } from './Logos';

interface AddMasterModalProps {
  districts: District[];
  defaultDistrictId: string | null;
  currentLang: Language;
  onClose: () => void;
  onAddMaster: (master: Master) => void;
}

export const AddMasterModal: React.FC<AddMasterModalProps> = ({
  districts,
  defaultDistrictId,
  currentLang,
  onClose,
  onAddMaster
}) => {
  const [districtId, setDistrictId] = useState<string>(defaultDistrictId || districts[0]?.id || 'chengalpattu');
  const [name, setName] = useState('');
  const [nameTamil, setNameTamil] = useState('');
  const [designation, setDesignation] = useState('District Joint Secretary');
  const [designationTamil, setDesignationTamil] = useState('மாவட்ட இணைச் செயலாளர்');
  const [beltRank, setBeltRank] = useState('5th Dan Black Belt');
  const [experienceYears, setExperienceYears] = useState<number>(15);
  const [academyName, setAcademyName] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [email, setEmail] = useState('');
  const [photoUrl, setPhotoUrl] = useState('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80');
  const [achievement, setAchievement] = useState('Certified Silambam Master & Coach');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const selectedDistrict = districts.find((d) => d.id === districtId);

    const newMaster: Master = {
      id: `m-${Date.now()}`,
      name: name.trim(),
      nameTamil: nameTamil.trim() || name.trim(),
      designation: designation.trim(),
      designationTamil: designationTamil.trim() || designation.trim(),
      districtId,
      districtName: selectedDistrict ? selectedDistrict.name : 'Chengalpattu',
      photoUrl: photoUrl.trim(),
      beltRank,
      experienceYears: Number(experienceYears) || 10,
      academyName: academyName.trim() || 'TamilNadu Silambam Academy',
      phone: phone.trim(),
      email: email.trim() || 'master@tn-silambam.org',
      address: `${selectedDistrict?.name || 'Chengalpattu'}, Tamil Nadu`,
      achievements: [achievement.trim()],
      isChiefMaster: false
    };

    onAddMaster(newMaster);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-slate-900 border-2 border-emerald-500/50 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <TSCLogo size={28} />
            <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">
              Register New District Silambam Master
            </span>
          </div>

          <button onClick={onClose} className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
          
          <div>
            <label className="block text-slate-300 font-bold mb-1">Select District Association *</label>
            <select
              value={districtId}
              onChange={(e) => setDistrictId(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-950 text-white border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              {districts.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.nameTamil} மாவட்டம்)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-bold mb-1">Master Name (English) *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Master R. Anbarasan"
                className="w-full p-2.5 rounded-xl bg-slate-950 text-white border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">பெயர் (தமிழ் Script)</label>
              <input
                type="text"
                value={nameTamil}
                onChange={(e) => setNameTamil(e.target.value)}
                placeholder="எ.கா. மாஸ்டர் R. அன்பரசன்"
                className="w-full p-2.5 rounded-xl bg-slate-950 text-white border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-bold mb-1">Designation Role *</label>
              <select
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-950 text-white border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="District President">District President</option>
                <option value="General Secretary">General Secretary</option>
                <option value="District Joint Secretary">District Joint Secretary</option>
                <option value="District Treasurer">District Treasurer</option>
                <option value="Chief Coach / Senior Asan">Chief Coach / Senior Asan</option>
                <option value="Technical Director">Technical Director</option>
                <option value="Women Wing Coordinator">Women Wing Coordinator</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Belt Dan / Rank *</label>
              <input
                type="text"
                required
                value={beltRank}
                onChange={(e) => setBeltRank(e.target.value)}
                placeholder="e.g. 5th Dan Black Belt"
                className="w-full p-2.5 rounded-xl bg-slate-950 text-white border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-bold mb-1">Academy Name</label>
              <input
                type="text"
                value={academyName}
                onChange={(e) => setAcademyName(e.target.value)}
                placeholder="e.g. Mamallan Silambam Academy"
                className="w-full p-2.5 rounded-xl bg-slate-950 text-white border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Years of Experience</label>
              <input
                type="number"
                min={1}
                max={60}
                value={experienceYears}
                onChange={(e) => setExperienceYears(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl bg-slate-950 text-white border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-bold mb-1">Phone Number *</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-950 text-white border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Photo Image URL</label>
              <input
                type="text"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="https://..."
                className="w-full p-2.5 rounded-xl bg-slate-950 text-white border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-bold mb-1">Primary Achievement / Medal</label>
            <input
              type="text"
              value={achievement}
              onChange={(e) => setAchievement(e.target.value)}
              placeholder="e.g. Gold Medalist in Surul Vaal & Velkambu"
              className="w-full p-2.5 rounded-xl bg-slate-950 text-white border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl shadow-lg transition-all text-sm mt-4"
          >
            Submit & Save Master Profile
          </button>
        </form>

      </div>
    </div>
  );
};
