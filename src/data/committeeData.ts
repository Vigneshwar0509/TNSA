import { Affiliation, Announcement, Tournament, WeaponStyle } from '../types';

export const AFFILIATIONS: Affiliation[] = [
  {
    id: 'tsc',
    name: 'TamilNadu Silambam Committee',
    shortName: 'TSC',
    logoType: 'TSC',
    badge: 'Apex State Body',
    description: 'Official governing committee for Silambam traditional sports, master registrations, and belt Dan grading across 14 districts in Tamil Nadu.'
  },
  {
    id: 'sai',
    name: 'Silambam Association of India',
    shortName: 'SAI',
    logoType: 'SAI',
    badge: 'National Governing Body',
    description: 'Recognized national sports organization representing Silambam martial arts across Indian states and national games selection.'
  },
  {
    id: 'isc',
    name: 'International Silambam Committee',
    shortName: 'ISC',
    logoType: 'ISC',
    badge: 'World Body',
    description: 'International apex body promoting traditional stick martial arts worldwide across Asia, Europe, Americas, and Oceania.'
  },
  {
    id: 'ecosoc',
    name: 'United Nations ECOSOC',
    shortName: 'ECOSOC UN',
    logoType: 'ECOSOC',
    badge: 'UN Consultative Accreditation',
    description: 'Special Consultative Status with United Nations Economic and Social Council promoting intangible cultural heritage and youth empowerment.'
  }
];

export const WEAPON_STYLES: WeaponStyle[] = [
  {
    id: 'kambu',
    name: 'Silambam Kambu (Staff)',
    nameTamil: 'சிலம்பக் கம்பு',
    englishTranslation: 'Bamboo Staff Fencing',
    description: 'Core bamboo stick made of flexible Kurunthadi bamboo (5 to 5.5 feet) used for rapid rotations, footwork strikes, and deflection techniques.',
    imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'surul-vaal',
    name: 'Surul Vaal (Flexible Sword)',
    nameTamil: 'சுருள்வாள்',
    englishTranslation: 'Flexible Whip Blade',
    description: 'Ultra-flexible steel whip sword requiring advanced speed and rhythm control to disarm opponents and neutralize multiple attacks.',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'velkambu',
    name: 'Velkambu (Spear)',
    nameTamil: 'வேல்கம்பு',
    englishTranslation: 'Traditional Spear Combat',
    description: 'Bamboo staff fitted with a sharp leaf-shaped spearhead inspired by Lord Murugan’s Vel, emphasizing thrusting accuracy.',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'maan-kombu',
    name: 'Maan Kombu (Deer Horns)',
    nameTamil: 'மான் கொம்பு',
    englishTranslation: 'Deer Horn Dagger',
    description: 'Dual deer horn weapon with steel points used in close-quarter defense and disarming opponents wielding staff or blades.',
    imageUrl: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'kutthu-varisai',
    name: 'Kutthu Varisai',
    nameTamil: 'குத்து வரிசை',
    englishTranslation: 'Unarmed Combat & Pressure Points',
    description: 'Unarmed strike sequences, evasive jumps, pressure point attacks (Varma Kalai), and animal stance footwork.',
    imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80'
  }
];

export const UPCOMING_TOURNAMENTS: Tournament[] = [
  {
    id: 't1',
    title: '38th Tamil Nadu State Senior Silambam Championship 2026',
    titleTamil: '38-வது தமிழ்நாடு மாநில சிலம்பச் சாம்பியன்ஷிப் 2026',
    date: 'August 15-17, 2026',
    location: 'Jawaharlal Nehru Indoor Stadium, Chennai',
    district: 'Chennai',
    category: 'Sub-Junior, Junior, Senior & Super Senior',
    status: 'Upcoming',
    registrationLink: '#'
  },
  {
    id: 't2',
    title: 'Chengalpattu District Inter-School & Club Silambam Meet',
    titleTamil: 'செங்கல்பட்டு மாவட்டப் பள்ளி மற்றும் கிளப் சிலம்பப் போட்டி',
    date: 'September 5, 2026',
    location: 'Chengalpattu Indoor Sports Complex, GST Road',
    district: 'Chengalpattu',
    category: 'Under 14, Under 17, Under 19',
    status: 'Upcoming',
    registrationLink: '#'
  },
  {
    id: 't3',
    title: 'State Master Referees & Dan Grading Seminar 2026',
    titleTamil: 'மாநில ஆசான் நடுவர் மற்றும் டான் தேர்வு கருத்தரங்கு',
    date: 'October 10, 2026',
    location: 'Race Course Sports Hall, Madurai',
    district: 'Madurai',
    category: 'Black Belt Dan Candidates & Referees',
    status: 'Upcoming',
    registrationLink: '#'
  }
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    title: 'Official Recognition by Sports Authority & ECOSOC UN Delegation',
    titleTamil: 'விளையாட்டு ஆணையம் மற்றும் ஐ.நா சபையின் அதிகாரப்பூர்வ அங்கீகாரம்',
    date: 'July 20, 2026',
    category: 'Achievement',
    content: 'TamilNadu Silambam Committee (TSC) has successfully renewed its national alignment with SAI and international accreditation under ECOSOC UN consultative status.'
  },
  {
    id: 'a2',
    title: 'District Master Directory Verification Drive across 14 Districts',
    titleTamil: '14 மாவட்ட ஆசான்கள் தகவல்கள் சரிபார்ப்பு முகாம்',
    date: 'July 10, 2026',
    category: 'Notice',
    content: 'All certified Masters in Chennai, Chengalpattu, Coimbatore, Erode, Kanchipuram, Karur, Madurai, Namakkal, Nilgiris, Pudukkottai, Salem, Virudhunagar, Thiruvallur, and Tirunelveli are requested to submit updated profiles.'
  },
  {
    id: 'a3',
    title: 'Annual State Silambam referee exam application opened',
    titleTamil: 'மாநில அளவிலான நடுவர் தேர்வு விண்ணப்பங்கள் வரவேற்பு',
    date: 'June 28, 2026',
    category: 'Event',
    content: 'Senior practitioners with at least 3rd Dan Black Belt are invited to register for the official TSC Technical Referee Examination.'
  }
];
