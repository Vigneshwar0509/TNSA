export type Language = 'en' | 'ta';

export interface Master {
  id: string;
  name: string;
  nameTamil: string;
  designation: string;
  designationTamil: string;
  districtId: string;
  districtName: string;
  photoUrl: string;
  beltRank: string;
  experienceYears: number;
  phone: string;
  email: string;
  address: string;
  achievements: string[];
  isChiefMaster?: boolean;
  isVerified?: boolean;
}

export interface District {
  id: string;
  name: string;
  nameTamil: string;
  code: string;
  heroBannerImage: string;
  heroImageCredit?: {
    attribution: string;
    sourceUrl: string;
    license: string;
  };
  groupPhotoCaption: string;
  description: string;
  descriptionTamil: string;
  headquarters: string;
  contactPerson: string;
  contactPhone: string;
  email: string;
  mastersCount: number;
  clubsCount: number | null;
  studentCount: number | null;
  establishedYear: number | null;
  masters: Master[];
}

export interface Affiliation {
  id: string;
  name: string;
  shortName: string;
  logoType: 'TSC' | 'ECOSOC' | 'SAI' | 'ISC';
  description: string;
  badge: string;
}

export interface WeaponStyle {
  id: string;
  name: string;
  nameTamil: string;
  englishTranslation: string;
  description: string;
  imageUrl: string;
}

export interface Tournament {
  id: string;
  title: string;
  titleTamil: string;
  date: string;
  location: string;
  district: string;
  category: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  registrationLink?: string;
}

export interface Announcement {
  id: string;
  title: string;
  titleTamil: string;
  date: string;
  category: 'Event' | 'Certification' | 'Notice' | 'Achievement';
  content: string;
}
