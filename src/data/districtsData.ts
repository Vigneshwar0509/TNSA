import { District, Master } from '../types';
import chengalpattuLandmarkPhoto from '../assets/images/chengalpattu-mahabalipuram.jpg';
import chennaiLandmarkPhoto from '../assets/images/chennai-marina.jpg';
import coimbatoreLandmarkPhoto from '../assets/images/coimbatore-marudhamalai.jpg';
import kanchipuramLandmarkPhoto from '../assets/images/kanchipuram-ekambareswarar.jpg';
import maduraiLandmarkPhoto from '../assets/images/madurai-meenakshi.jpg';
import nilgirisLandmarkPhoto from '../assets/images/nilgiris-doddabetta.jpg';
import pudukkottaiLandmarkPhoto from '../assets/images/pudukkottai-sittannavasal.jpg';
import salemLandmarkPhoto from '../assets/images/salem-mettur-dam.jpg';
import virudhunagarLandmarkPhoto from '../assets/images/virudhunagar-andal-temple.jpg';
import tirunelveliLandmarkPhoto from '../assets/images/tirunelveli-nellaiappar.jpg';
import cglM1Photo from '../assets/images/masters/grandmaster.jpeg';
import cglM2Photo from '../assets/images/masters/suryaceo.jpeg';
import cglM3Photo from '../assets/images/masters/vij.jpeg';
import cglM4Photo from '../assets/images/masters/vim.jpeg';
import cglM5Photo from '../assets/images/masters/kir1.jpeg';
import cglM6Photo from '../assets/images/masters/manu.jpeg';
import chennaiVinothPhoto from '../assets/images/masters/chennai-vinoth-kumar.jpg';
import chennaiElavarasanPhoto from '../assets/images/masters/chennai-elavarasan.jpg';
import chennaiDhatchanamoorthyPhoto from '../assets/images/masters/chennai-dhatchanamoorthy.jpg';
import karurKajindiranPhoto from '../assets/images/masters/karur-1-1.jpeg';
import karurKarthikeyanPhoto from '../assets/images/masters/karur-1-2.jpeg';
import namakkalSekarPhoto from '../assets/images/masters/namakkal-1-1.jpeg';
import namakkalKajindiranPhoto from '../assets/images/masters/namakkal-1-2.jpeg';
import namakkalKarthikeyanPhoto from '../assets/images/masters/namakkal-1-3.jpeg';
import karurLandmarkPhoto from '../assets/images/karur-pasupatheeswarar.jpg';
import namakkalLandmarkPhoto from '../assets/images/namakkal-fort.jpg';
import thiruvallurLandmarkPhoto from '../assets/images/thiruvallur-tiruttani-temple.jpg';
import erodeBhavaniTemplePhoto from '../assets/images/erode-bhavani-temple.jpg';
import erodeMohanaSundaramPhoto from '../assets/images/masters/erode-mohana-sundaram.jpg';
import erodeKanagarajPhoto from '../assets/images/masters/erode-kanagaraj.jpeg';
import erodeDineshrajPhoto from '../assets/images/masters/erode-dineshraj.jpeg';
import erodeBalamuruganPhoto from '../assets/images/masters/erode-balamurugan.jpeg';
import erodeGopinathPhoto from '../assets/images/masters/erode-gopinath.jpeg';
import thiruvallurM1Photo from '../assets/images/masters/page-1.jpg';
import thiruvallurM2Photo from '../assets/images/masters/page-2.jpg';
import thiruvallurM3Photo from '../assets/images/masters/page-3.jpg';
import thiruvallurM4Photo from '../assets/images/masters/page-4.jpg';
import thiruvallurM5Photo from '../assets/images/masters/page-5.jpg';
import thiruvallurM6Photo from '../assets/images/masters/page-6.jpg';
import thiruvallurM7Photo from '../assets/images/masters/page-7.jpg';
import thiruvallurM8Photo from '../assets/images/masters/page-8.jpg';
import thiruvallurM9Photo from '../assets/images/masters/page-9.jpg';
import thiruvallurM10Photo from '../assets/images/masters/page-10.jpg';
import thiruvallurM11Photo from '../assets/images/masters/page-11.jpg';
import thiruvallurM12Photo from '../assets/images/masters/page-12.jpg';
import thiruvallurM13Photo from '../assets/images/masters/page-13.jpg';


export const INITIAL_DISTRICTS: District[] = [
  {
    id: 'chengalpattu',
    name: 'Chengalpattu',
    nameTamil: 'செங்கல்பட்டை',
    code: 'CGL',
    heroBannerImage: chengalpattuLandmarkPhoto,
    heroImageCredit: {
      attribution: 'Vyacheslav Argenberg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mamallapuram,_Shore_Temple,_Bay_of_Bengal,_India.jpg',
      license: 'CC BY 4.0'
    },
    groupPhotoCaption: 'Shore Temple, Mamallapuram, Chengalpattu',
    description: 'Premier coastal Silambam hub of Tamil Nadu hosting state-level staff fencing championships, traditional martial art training camps, and referee certification programs.',
    descriptionTamil: 'தமிழ்நாட்டின் முதன்மை சிலம்பக் கலை மையம். மாநில அளவிலான சிலம்பப் போட்டிகள் மற்றும் ஆசான் பயிற்சிகள் வழங்கும் மாவட்டம்.',
    headquarters: 'GST Road, Chengalpattu, TN 603001',
    contactPerson: 'Grandmaster K. Rajendran Asan',
    contactPhone: '+91 98401 23456',
    email: 'chengalpattu@tn-silambam.org',
    mastersCount: 18,
    clubsCount: 32,
    studentCount: 1450,
    establishedYear: 1998,
    masters: [
      {
        id: 'cgl-m1',
        name: 'Shihan RAJA SEKAR R',
        nameTamil: 'ஷிஹான் ராஜா சேகர் ஆர்',
        designation: 'District President & Chief Patron',
        designationTamil: 'மாவட்டத் தலைவர் & தலைமைப் புரவலர்',
        districtId: 'chengalpattu',
        districtName: 'Chengalpattu',
        photoUrl: cglM1Photo,
        beltRank: '6th Dan Black Belt',
        experienceYears: 52,
        
        phone: '+91 98401 23456',
        email: 'rajendran.cgl@tn-silambam.org',
        address: 'No. 14, Main Road, Chengalpattu',
        achievements: [
          'Kalaimamani Awardee for Traditional Martial Arts',
          'Trained over 5,000 Silambam practitioners across South India',
          'Chief Referee for Asian Silambam Championship 2022'
        ],
        isChiefMaster: true
      },
      {
        id: 'cgl-m2',
        name: 'DR. R SURYA',
        nameTamil: 'டாக்டர் ஆர். சூர்யா',
        designation: 'Chief Executive & Master',
        designationTamil: 'தலைமை நிர்வாக அதிகாரி மற்றும் கப்பல் தலைவர்',
        districtId: 'chengalpattu',
        districtName: 'Chengalpattu',
        photoUrl: cglM2Photo,
        // photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        beltRank: '6th Dan Black Belt',
        experienceYears: 25,
        
        phone: '+91 94442 88901',
        email: 'vijay.secretary.cgl@tn-silambam.org',
        address: 'GST Road, Maraimalai Nagar',
        achievements: [
          'Organized 12 State Level          npm run dev Silambam Championships',
          'Gold Medalist in Surul Vaal & Velkambu (1998)',
          'National Silambam Association Certified Examiner'
        ]
      },
      {
        id: 'cgl-m3',
        name: 'S. Vijayakumar. DECE, MSC',
        nameTamil: 'எஸ். விஜயகுமார். டி.இ.சி.இ., எம்.எஸ்.சி.',
        designation: 'Namaya Manager',
        designationTamil: 'நிறுவன மேலாளர்',
        districtId: 'chengalpattu',
        districtName: 'Chengalpattu',
        photoUrl: cglM3Photo,
        // photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        beltRank: 'Silambam Black Belt',
        experienceYears: 10,
        
        phone: '+91 94442 88901',
        email: 'vijay.secretary.cgl@tn-silambam.org',
        address: 'GST Road, Maraimalai Nagar',
        achievements: [
          'International Master',
          'International referee',
          'Silambam black belt'
        ]
      },
      {
        id: 'cgl-m3',
        name: 'R. Vimala Priya BE',
        nameTamil: 'ர.விமலா பிரியா BE',
        designation: 'Master',
        designationTamil: 'யோகா குரு',
        districtId: 'chengalpattu',
        districtName: 'Chengalpattu',
        photoUrl: cglM4Photo,
        // photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        beltRank: 'National Gold Medalist',
        experienceYears: 10,
        
        phone: '+91 94442 88901',
        email: 'vijay.secretary.cgl@tn-silambam.org',
        address: 'GST Road, Maraimalai Nagar',
        achievements: [
          'National Gold Medalist'
        ]
      },
      {
      id: 'cgl-m3',
        name: 'K. Keerthika',
        nameTamil: 'K.கீர்த்திகா',
        designation: 'Instructor',
        designationTamil: 'பயிற்றுவிப்பாளர்',
        districtId: 'chengalpattu',
        districtName: 'Chengalpattu',
        photoUrl: cglM5Photo,
        // photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        beltRank: 'National Gold Medalist',
        experienceYears: 7,
        
        phone: '+91 94442 88901',
        email: 'vijay.secretary.cgl@tn-silambam.org',
        address: 'GST Road, Maraimalai Nagar',
        achievements: [
          
        ]
      },
      {
        id: 'cgl-m3',
        name: 'Manudesh VijayKumar',
        nameTamil: 'Manudesh VijayKumar',
        designation: 'The Star Student',
        designationTamil: 'சிறந்த மாணவர்',
        districtId: 'chengalpattu',
        districtName: 'Chengalpattu',
        photoUrl: cglM6Photo,
        // photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        beltRank: 'National Gold Medalist',
        experienceYears: 9,
        
        phone: '+91 94442 88901',
        email: 'vijay.secretary.cgl@tn-silambam.org',
        address: 'GST Road, Maraimalai Nagar',
        achievements: [
          
        ]
      }
    ]
  },
  {
    id: 'chennai',
    name: 'Chennai',
    nameTamil: 'சென்னை',
    code: 'CHN',
    heroBannerImage: chennaiLandmarkPhoto,
    heroImageCredit: {
      attribution: 'Dey.sandip',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:MGR_Memorial,_Marina_Beach.jpg',
      license: 'CC BY-SA 4.0'
    },
    groupPhotoCaption: 'MGR Memorial, Marina Beach, Chennai',
    description: 'Capital district headquarters leading urban Silambam academies, university championships, and national delegation selections.',
    descriptionTamil: 'தலைநகர் மாவட்ட சிலம்ப சங்கம். நகர்ப்புற பயிற்சி மையங்கள் மற்றும் தேசிய போட்டிகளுக்கான பயிற்சிகள்.',
    headquarters: 'Jawaharlal Nehru Stadium Complex, Periamet, Chennai 600003',
    contactPerson: 'Dr. Rubesh Sundaram',
    contactPhone: '',
    email: 'chennai@tn-silambam.org',
    mastersCount: 24,
    clubsCount: 48,
    studentCount: 2800,
    establishedYear: 1985,
    masters: [
      {
        id: 'chn-pdf-rubesh',
        name: 'Dr. Rubesh Sundaram',
        nameTamil: '',
        designation: 'Secretary',
        designationTamil: '',
        districtId: 'chennai',
        districtName: 'Chennai',
        photoUrl: '',
        beltRank: 'Not listed',
        experienceYears: 0,
        phone: '',
        email: '',
        address: '',
        achievements: [],
        isVerified: false
      },
      {
        id: 'chn-pdf-vinoth',
        name: 'Dr. V. Vinoth Kumar',
        nameTamil: '',
        designation: 'Joint Secretary',
        designationTamil: '',
        districtId: 'chennai',
        districtName: 'Chennai',
        photoUrl: chennaiVinothPhoto,
        beltRank: 'Not listed',
        experienceYears: 0,
        phone: '',
        email: '',
        address: '',
        achievements: [],
        isVerified: false
      },
      {
        id: 'chn-pdf-elavarasan',
        name: 'Elavarasan S',
        nameTamil: '',
        designation: 'Technical Director',
        designationTamil: '',
        districtId: 'chennai',
        districtName: 'Chennai',
        photoUrl: chennaiElavarasanPhoto,
        beltRank: 'Not listed',
        experienceYears: 0,
        phone: '',
        email: '',
        address: '',
        achievements: [],
        isVerified: false
      },
      {
        id: 'chn-pdf-dhatchanamoorthy',
        name: 'Dhatchanamoorthy M',
        nameTamil: '',
        designation: 'Treasurer',
        designationTamil: '',
        districtId: 'chennai',
        districtName: 'Chennai',
        photoUrl: chennaiDhatchanamoorthyPhoto,
        beltRank: 'Not listed',
        experienceYears: 0,
        phone: '',
        email: '',
        address: '',
        achievements: [],
        isVerified: false
      }
    ]
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore',
    nameTamil: 'கோயம்புத்தூர்',
    code: 'CBE',
    heroBannerImage: coimbatoreLandmarkPhoto,
    heroImageCredit: {
      attribution: 'Kamesh kumar',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Marudhamalai_Murugan_Temple,_Coimbatore.jpg',
      license: 'CC BY 2.0'
    },
    groupPhotoCaption: 'Marudhamalai Murugan Temple, Coimbatore',
    description: 'Western Tamil Nadu martial arts stronghold renowned for traditional Kambu Sandai power fencing and youth training centers.',
    descriptionTamil: 'மேற்கு மண்டல சிலம்ப பாரம்பரிய மையம். கொங்கு நாட்டின் முன்னணி சிலம்ப ஆசான்கள்.',
    headquarters: 'Nehru Stadium Sports Complex, Coimbatore 641018',
    contactPerson: 'Master S. Devaraj Asan',
    contactPhone: '+91 98422 33445',
    email: 'coimbatore@tn-silambam.org',
    mastersCount: 20,
    clubsCount: 36,
    studentCount: 1950,
    establishedYear: 1992,
    masters: [
      {
        id: 'cbe-m1',
        name: 'Grandmaster S. Devaraj Asan',
        nameTamil: 'கிராண்ட்மாஸ்டர் S. தேவராஜ் ஆசான்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'coimbatore',
        districtName: 'Coimbatore',
        photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
        beltRank: '7th Dan Black Belt',
        experienceYears: 31,
        
        phone: '+91 98422 33445',
        email: 'devaraj.cbe@tn-silambam.org',
        address: 'RS Puram, Coimbatore',
        achievements: ['Senior Traditional Weapon Master', 'Kongu Traditional Arts Life Achievement Award']
      },
      {
        id: 'cbe-m2',
        name: 'Master P. Arumugam',
        nameTamil: 'மாஸ்டர் P. ஆறுமுகம்',
        designation: 'General Secretary',
        designationTamil: 'பொதுச் செயலாளர்',
        districtId: 'coimbatore',
        districtName: 'Coimbatore',
        photoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
        beltRank: '6th Dan Black Belt',
        experienceYears: 20,
        
        phone: '+91 94430 88776',
        email: 'arumugam.cbe@tn-silambam.org',
        address: 'Gandhipuram, Coimbatore',
        achievements: ['Organized All-India Inter-School Championship', 'Expert in Maan Kombu Combat']
      }
    ]
  },
  {
    id: 'erode',
    name: 'Erode',
    nameTamil: 'ஈரோடு',
    code: 'ERD',
    heroBannerImage: erodeBhavaniTemplePhoto,
    heroImageCredit: {
      attribution: 'பா. ஜம்புலிங்கம்',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bhavani_sangamesvarar_temple_amman_shrine4.jpg',
      license: 'CC BY-SA 4.0'
    },
    groupPhotoCaption: 'Bhavani Sangameswarar Temple, Erode',
    description: 'Erode District Silambam Committee office bearers and masters.',
    descriptionTamil: 'ஈரோடு மாவட்ட தமிழ்நாடு சிலம்பம் கமிட்டி நிர்வாகிகள் மற்றும் ஆசான்கள்.',
    headquarters: 'Erode District, Tamil Nadu',
    contactPerson: 'S. S. Mohana Sundaram',
    contactPhone: '',
    email: '',
    mastersCount: 5,
    clubsCount: null,
    studentCount: null,
    establishedYear: null,
    masters: [
      {
        id: 'erd-m1',
        name: 'S. S. Mohana Sundaram',
        nameTamil: 'S. S. மோகன சுந்தரம்',
        designation: 'District Secretary & National Silambam Association Vice President',
        designationTamil: 'மாவட்டச் செயலாளர், தமிழ்நாடு சிலம்பம் கமிட்டி; துணைத் தலைவர், தேசிய சிலம்பம் அசோசியேஷன்',
        districtId: 'erode',
        districtName: 'Erode',
        photoUrl: erodeMohanaSundaramPhoto,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Erode, Tamil Nadu',
        achievements: ['Vice President, National Silambam Association']
      },
      {
        id: 'erd-m2',
        name: 'C. Kanagaraj',
        nameTamil: 'C. கனகராஜ்',
        designation: 'District President',
        designationTamil: 'ஈரோடு மாவட்டத் தலைவர், தமிழ்நாடு சிலம்பம் கமிட்டி',
        districtId: 'erode',
        districtName: 'Erode',
        photoUrl: erodeKanagarajPhoto,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Erode, Tamil Nadu',
        achievements: ['Erode District President, Tamil Nadu Silambam Committee']
      },
      {
        id: 'erd-m3',
        name: 'Dineshraj',
        nameTamil: 'தினேஷ்ராஜ்',
        designation: 'Master',
        designationTamil: 'ஆசான்',
        districtId: 'erode',
        districtName: 'Erode',
        photoUrl: erodeDineshrajPhoto,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Erode, Tamil Nadu',
        achievements: []
      },
      {
        id: 'erd-m4',
        name: 'Balamurugan',
        nameTamil: 'பாலமுருகன்',
        designation: 'Master',
        designationTamil: 'ஆசான்',
        districtId: 'erode',
        districtName: 'Erode',
        photoUrl: erodeBalamuruganPhoto,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Erode, Tamil Nadu',
        achievements: []
      },
      {
        id: 'erd-m5',
        name: 'Gopinath',
        nameTamil: 'கோபிநாத்',
        designation: 'Master',
        designationTamil: 'ஆசான்',
        districtId: 'erode',
        districtName: 'Erode',
        photoUrl: erodeGopinathPhoto,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Erode, Tamil Nadu',
        achievements: []
      }
    ]
  },
  {
    id: 'kanchipuram',
    name: 'Kanchipuram',
    nameTamil: 'காஞ்சிபுரம்',
    code: 'KPM',
    heroBannerImage: kanchipuramLandmarkPhoto,
    heroImageCredit: {
      attribution: 'Pinakpani',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ekambareswarar_Temple_at_night_in_Kanchipuram_01.jpg',
      license: 'CC BY 4.0'
    },
    groupPhotoCaption: 'Ekambareswarar Temple, Kanchipuram',
    description: 'Historical Pallava Kingdom center keeping classical temple martial arts traditions and staff choreography vibrant.',
    descriptionTamil: 'பல்லவ நாட்டின் வரலாற்றுச் சிறப்புமிக்க சிலம்ப சங்கம். கோயில் கலை சிலம்ப பயிற்சிகள்.',
    headquarters: 'Kamatchi Amman Kovil Sannathi, Kanchipuram 631502',
    contactPerson: 'Master C. Shanmugam',
    contactPhone: '+91 98405 77889',
    email: 'kanchipuram@tn-silambam.org',
    mastersCount: 16,
    clubsCount: 28,
    studentCount: 1320,
    establishedYear: 1995,
    masters: [
      {
        id: 'kpm-m1',
        name: 'Master C. Shanmugam Asan',
        nameTamil: 'மாஸ்டர் C. சண்முகம் ஆசான்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'kanchipuram',
        districtName: 'Kanchipuram',
        photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
        beltRank: '7th Dan Black Belt',
        experienceYears: 30,
        
        phone: '+91 98405 77889',
        email: 'shanmugam.kpm@tn-silambam.org',
        address: 'Gandhi Road, Kanchipuram',
        achievements: ['Pallava Heritage Martial Arts Award', 'Author of Ancient Silambam Manuscripts']
      }
    ]
  },
  {
    id: 'karur',
    name: 'Karur',
    nameTamil: 'கரூர்',
    code: 'KRR',
    heroBannerImage: karurLandmarkPhoto,
    heroImageCredit: {
      attribution: 'Lakshana Ramasamy',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Karur_Kalyana_Pasupatheeswaran_temple.jpg',
      license: 'CC0'
    },
    groupPhotoCaption: 'Kalyana Pasupatheeswarar Temple, Karur',
    description: 'Karnan Silambam Academy represents the Karur district Silambam administration and promotes traditional martial arts training.',
    descriptionTamil: 'கர்னன் சிலம்ப அகாடமி கரூர் மாவட்ட சிலம்ப நிர்வாகத்தையும் பாரம்பரிய கலைப் பயிற்சிகளையும் முன்னெடுக்கிறது.',
    headquarters: 'Karnan Silambam Academy, Karur, Tamil Nadu',
    contactPerson: 'S. S. Kajindiran',
    contactPhone: '',
    email: '',
    mastersCount: 2,
    clubsCount: 19,
    studentCount: 880,
    establishedYear: 2004,
    masters: [
      {
        id: 'krr-m1',
        name: 'S. S. Kajindiran',
        nameTamil: 'S. S. கஜிந்திரன்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'karur',
        districtName: 'Karur',
        photoUrl: karurKajindiranPhoto,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Karnan Silambam Academy, Karur, Tamil Nadu',
        achievements: ['President of Karnan Silambam Academy, Karur']
      },
      {
        id: 'krr-m2',
        name: 'M. Karthikeyan',
        nameTamil: 'M. கார்த்திகேயன்',
        designation: 'General Secretary',
        designationTamil: 'பொது செயலாளர்',
        districtId: 'karur',
        districtName: 'Karur',
        photoUrl: karurKarthikeyanPhoto,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Karnan Silambam Academy, Karur, Tamil Nadu',
        achievements: ['General Secretary of Karnan Silambam Academy, Karur']
      }
    ]
  },
  {
    id: 'madurai',
    name: 'Madurai',
    nameTamil: 'மதுரை',
    code: 'MDU',
    heroBannerImage: maduraiLandmarkPhoto,
    heroImageCredit: {
      attribution: 'Bernard Gagnon',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gopuram_Madurai.jpg',
      license: 'CC BY-SA 3.0'
    },
    groupPhotoCaption: 'Meenakshi Temple Gopuram, Madurai',
    description: 'The ancient Pandya capital and world spiritual heartland of classical Silambam, Kutthu Varisai, and Surul Vaal expertise.',
    descriptionTamil: 'பாண்டிய நாட்டின் வரலாற்று தொட்டில். தமிழ் கலாச்சார தலைநகரின் முதன்மை சிலம்ப சங்கம்.',
    headquarters: 'Race Course Stadium, Madurai 625002',
    contactPerson: 'Grandmaster N. Pandian Asan',
    contactPhone: '+91 98421 88900',
    email: 'madurai@tn-silambam.org',
    mastersCount: 26,
    clubsCount: 52,
    studentCount: 3100,
    establishedYear: 1978,
    masters: [
      {
        id: 'mdu-m1',
        name: 'Grandmaster N. Pandian Asan',
        nameTamil: 'கிராண்ட்மாஸ்டர் N. பாண்டியன் ஆசான்',
        designation: 'District President & Senior Patron',
        designationTamil: 'மாவட்டத் தலைவர் & மூத்த புரவலர்',
        districtId: 'madurai',
        districtName: 'Madurai',
        photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        beltRank: '9th Dan Senior Grandmaster',
        experienceYears: 42,
        
        phone: '+91 98421 88900',
        email: 'pandian.mdu@tn-silambam.org',
        address: 'Tallakulam, Madurai',
        achievements: [
          'State Highest Honor for Silambam Preservation',
          'Trained 4 Generations of Silambam Masters',
          'Chief Architect of Modern Kambu Sandai Scoring Rules'
        ],
        isChiefMaster: true
      },
      {
        id: 'mdu-m2',
        name: 'Master K. Muthuramalingam',
        nameTamil: 'மாஸ்டர் K. முத்துராமலிங்கம்',
        designation: 'General Secretary',
        designationTamil: 'பொதுச் செயலாளர்',
        districtId: 'madurai',
        districtName: 'Madurai',
        photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
        beltRank: '7th Dan Black Belt',
        experienceYears: 25,
        
        phone: '+91 98422 99001',
        email: 'muthu.mdu@tn-silambam.org',
        address: 'Simmakkal, Madurai',
        achievements: ['Organized South Asian Martial Arts Expo', 'International Gold Medalist']
      }
    ]
  },
  {
    id: 'namakkal',
    name: 'Namakkal',
    nameTamil: 'நாமக்கல்',
    code: 'NMK',
    heroBannerImage: namakkalLandmarkPhoto,
    heroImageCredit: {
      attribution: 'Ssriram mt',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Namakkal_Fort_(7).jpg',
      license: 'CC BY-SA 4.0'
    },
    groupPhotoCaption: 'Namakkal Fort',
    description: 'Parasuram Silambam Academy represents the Namakkal district administration and promotes traditional Silambam training.',
    descriptionTamil: 'பரசுராம் சிலம்ப அகாடமி நாமக்கல் மாவட்ட சிலம்ப நிர்வாகத்தையும் பாரம்பரிய சிலம்பப் பயிற்சிகளையும் முன்னெடுக்கிறது.',
    headquarters: 'Parasuram Silambam Academy, Namakkal, Tamil Nadu',
    contactPerson: 'S. Sekar',
    contactPhone: '',
    email: '',
    mastersCount: 3,
    clubsCount: 20,
    studentCount: 920,
    establishedYear: 2002,
    masters: [
      {
        id: 'nmk-m1',
        name: 'S. Sekar',
        nameTamil: 'S. சேகர்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'namakkal',
        districtName: 'Namakkal',
        photoUrl: namakkalSekarPhoto,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Parasuram Silambam Academy, Namakkal, Tamil Nadu',
        achievements: ['President of Parasuram Silambam Academy, Namakkal']
      },
      {
        id: 'nmk-m2',
        name: 'S. S. Kajindiran',
        nameTamil: 'S. S. கஜிந்திரன்',
        designation: 'General Secretary',
        designationTamil: 'பொதுச் செயலாளர்',
        districtId: 'namakkal',
        districtName: 'Namakkal',
        photoUrl: namakkalKajindiranPhoto,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Parasuram Silambam Academy, Namakkal, Tamil Nadu',
        achievements: ['General Secretary of Parasuram Silambam Academy, Namakkal']
      },
      {
        id: 'nmk-m3',
        name: 'M. Karthikeyan',
        nameTamil: 'M. கார்த்திகேயன்',
        designation: 'Treasurer',
        designationTamil: 'பொருளாளர்',
        districtId: 'namakkal',
        districtName: 'Namakkal',
        photoUrl: namakkalKarthikeyanPhoto,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Parasuram Silambam Academy, Namakkal, Tamil Nadu',
        achievements: ['Treasurer of Parasuram Silambam Academy, Namakkal']
      }
    ]
  },
  {
    id: 'nilgiris',
    name: 'Nilgiris',
    nameTamil: 'நீலகிரி',
    code: 'NLG',
    heroBannerImage: nilgirisLandmarkPhoto,
    heroImageCredit: {
      attribution: 'Timothy A. Gonsalves',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Arts_College_Hill_Ooty_Nilgiris_Mar21_A7C_00188.jpg',
      license: 'CC BY-SA 4.0'
    },
    groupPhotoCaption: 'Doddabetta Peak and Ooty, Nilgiris',
    description: 'High altitude mountain district Silambam training hub promoting stamina, high-elevation agility, and hill region youth tournaments.',
    descriptionTamil: 'நீலகிரி மலை மாவட்ட சிலம்ப சங்கம். மலைவாழ் இளைஞர்களுக்கான சிலம்பப் பயிற்சி முகாம்.',
    headquarters: 'HADAP Campus, Ooty, Nilgiris 643001',
    contactPerson: 'Master J. Richard Asan',
    contactPhone: '+91 94435 44332',
    email: 'nilgiris@tn-silambam.org',
    mastersCount: 10,
    clubsCount: 15,
    studentCount: 650,
    establishedYear: 2005,
    masters: [
      {
        id: 'nlg-m1',
        name: 'Master J. Richard Asan',
        nameTamil: 'மாஸ்டர் J. ரிச்சர்ட் ஆசான்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'nilgiris',
        districtName: 'Nilgiris',
        photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
        beltRank: '6th Dan Black Belt',
        experienceYears: 21,
        
        phone: '+91 94435 44332',
        email: 'richard.nlg@tn-silambam.org',
        address: 'Commercial Road, Ooty',
        achievements: ['Organized Highest Altitude Silambam Meet', 'Hill Region Youth Sports Medalist']
      }
    ]
  },
  {
    id: 'pudukkottai',
    name: 'Pudukkottai',
    nameTamil: 'புதுக்கோட்டை',
    code: 'PDK',
    heroBannerImage: pudukkottaiLandmarkPhoto,
    heroImageCredit: {
      attribution: 'R. K. Lakshmi',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:N-TN-C166_Rock_cut_Jain_Temple_Sittannavasal_Pudukkottai.jpg',
      license: 'CC BY-SA 4.0'
    },
    groupPhotoCaption: 'Sittannavasal Rock-cut Jain Temple, Pudukkottai',
    description: 'Royal Thondaiman heritage district known for ancient weapons preservation including Maan Kombu, Knife Defense, and Surul Vaal.',
    descriptionTamil: 'தொண்டைமான் சமஸ்தான சிலம்ப சங்கம். மான் கொம்பு மற்றும் சுருள்வாள் கலைப் பாதுகாப்பு.',
    headquarters: 'Sports Authority Complex, Pudukkottai 622001',
    contactPerson: 'Master A. Veerapandian',
    contactPhone: '+91 98424 66778',
    email: 'pudukkottai@tn-silambam.org',
    mastersCount: 15,
    clubsCount: 24,
    studentCount: 1150,
    establishedYear: 1993,
    masters: [
      {
        id: 'pdk-m1',
        name: 'Master A. Veerapandian Asan',
        nameTamil: 'மாஸ்டர் A. வீரபாண்டியன் ஆசான்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'pudukkottai',
        districtName: 'Pudukkottai',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        beltRank: '7th Dan Black Belt',
        experienceYears: 29,
        
        phone: '+91 98424 66778',
        email: 'veerapandian.pdk@tn-silambam.org',
        address: 'East Main Street, Pudukkottai',
        achievements: ['Preserver of Ancient Royal Weapons Techniques', 'State Lifetime Service Award']
      }
    ]
  },
  {
    id: 'salem',
    name: 'Salem',
    nameTamil: 'சேலம்',
    code: 'SLM',
    heroBannerImage: salemLandmarkPhoto,
    heroImageCredit: {
      attribution: 'Reshmamohamed',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mettur_dam_salem.jpg',
      license: 'CC0'
    },
    groupPhotoCaption: 'Mettur Dam, Salem',
    description: 'Central Tamil Nadu sports hub conducting annual inter-district championships, referee clinics, and belt rank grading.',
    descriptionTamil: 'மத்திய மண்டல சிலம்ப தலைமையகம். நடுவர் ஆலோசனைக் கூட்டங்கள் மற்றும் தகுதிப் தேர்வுகள்.',
    headquarters: 'Mahatma Gandhi Stadium, Salem 636007',
    contactPerson: 'Master R. Karthikeyan',
    contactPhone: '+91 98427 33221',
    email: 'salem@tn-silambam.org',
    mastersCount: 19,
    clubsCount: 34,
    studentCount: 1780,
    establishedYear: 1990,
    masters: [
      {
        id: 'slm-m1',
        name: 'Master R. Karthikeyan Asan',
        nameTamil: 'மாஸ்டர் R. கார்த்திகேயன் ஆசான்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'salem',
        districtName: 'Salem',
        photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        beltRank: '7th Dan Black Belt',
        experienceYears: 27,
        
        phone: '+91 98427 33221',
        email: 'karthikeyan.slm@tn-silambam.org',
        address: 'Hasthampatti, Salem',
        achievements: ['Organized 15 State Level Championships', 'Chief Examiner for Western Region']
      }
    ]
  },
  {
    id: 'virudhunagar',
    name: 'Virudhunagar',
    nameTamil: 'விருதுநகர்',
    code: 'VDN',
    heroBannerImage: virudhunagarLandmarkPhoto,
    heroImageCredit: {
      attribution: 'Gauthaman',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Andal_Temple.jpg',
      license: 'Public domain'
    },
    groupPhotoCaption: 'Andal Temple, Srivilliputhur, Virudhunagar',
    description: 'Southern district renowned for Kamarajar heritage, intense physical conditioning, and traditional stick rotation speed.',
    descriptionTamil: 'தென்மண்டல சிலம்ப சங்கம். அதிவேக கம்பு சுழற்சி மற்றும் உடல்திறன் பயிற்சி பாசறை.',
    headquarters: 'Kamarajar District Sports Complex, Virudhunagar 626001',
    contactPerson: 'Master P. Sundararam',
    contactPhone: '+91 98435 88990',
    email: 'virudhunagar@tn-silambam.org',
    mastersCount: 16,
    clubsCount: 26,
    studentCount: 1250,
    establishedYear: 1996,
    masters: [
      {
        id: 'vdn-m1',
        name: 'Master P. Sundararam Asan',
        nameTamil: 'மாஸ்டர் P. சுந்தரராம் ஆசான்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'virudhunagar',
        districtName: 'Virudhunagar',
        photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
        beltRank: '6th Dan Black Belt',
        experienceYears: 25,
        
        phone: '+91 98435 88990',
        email: 'sundar.vdn@tn-silambam.org',
        address: 'Madurai Road, Virudhunagar',
        achievements: ['State Best Trainer Award 2020', 'Pioneer in High Speed Double Stick Alangaram']
      }
    ]
  },
  {
    id: 'thiruvallur',
    name: 'Thiruvallur',
    nameTamil: 'திருவள்ளூர்',
    code: 'TLR',
    heroBannerImage: thiruvallurLandmarkPhoto,
    heroImageCredit: {
      attribution: 'Sivanantham Govindan',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Subramaniya_Swamy_Temple,_Tiruttani.jpg',
      license: 'CC BY-SA 4.0'
    },
    groupPhotoCaption: 'Subramaniya Swamy Temple, Tiruttani',
    description: 'Official Thiruvallur District Silambam Committee directory with district office bearers and committee members.',
    descriptionTamil: 'திருவள்ளூர் மாவட்ட சிலம்பக் குழுவின் அதிகாரப்பூர்வ நிர்வாக மற்றும் குழு உறுப்பினர் விவரங்கள்.',
    headquarters: 'Thiruvallur District Silambam Committee, Tamil Nadu',
    contactPerson: 'Dr. S. Raja',
    contactPhone: '',
    email: '',
    mastersCount: 13,
    clubsCount: 29,
    studentCount: 1400,
    establishedYear: 1999,
    masters: [
      {
        id: 'tlr-m1',
        name: 'Dr. S. Raja',
        nameTamil: 'டாக்டர் S. ராஜா',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM1Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m2',
        name: 'J. Rajini',
        nameTamil: 'J. ரஜினி',
        designation: 'District Secretary',
        designationTamil: 'மாவட்டச் செயலாளர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM2Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m3',
        name: 'M. Baskar',
        nameTamil: 'M. பாஸ்கர்',
        designation: 'Treasurer',
        designationTamil: 'பொறுளாளர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM3Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m4',
        name: 'Dr. N. Sangeetha',
        nameTamil: 'Dr. N. சங்கீதா',
        designation: 'Joint Secretary',
        designationTamil: 'இணைச் செயலாளர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM4Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m5',
        name: 'M. Raja',
        nameTamil: 'M. ராஜா',
        designation: 'Technical Director',
        designationTamil: 'தொழில்நுட்ப இயக்குநர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM5Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m6',
        name: 'C. Selvaraj',
        nameTamil: 'C. செல்வராஜ்',
        designation: 'Committee Chairman',
        designationTamil: 'குழுத் தலைவர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM6Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m7',
        name: 'M. Raja',
        nameTamil: 'M. ராஜா',
        designation: 'Committee Member',
        designationTamil: 'குழு உறுப்பினர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM7Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m8',
        name: 'C. Selvaraj',
        nameTamil: 'C. செல்வராஜ்',
        designation: 'Committee Member',
        designationTamil: 'குழு உறுப்பினர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM8Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m9',
        name: 'N. Poobalan',
        nameTamil: 'N. பூபாலன்',
        designation: 'Committee Member',
        designationTamil: 'குழு உறுப்பினர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM9Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m10',
        name: 'R. Karthik',
        nameTamil: 'R. கார்த்திக்',
        designation: 'Committee Member',
        designationTamil: 'குழு உறுப்பினர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM10Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m11',
        name: 'N. Saranraj',
        nameTamil: 'N. சரண்ராஜ்',
        designation: 'Committee Member',
        designationTamil: 'குழு உறுப்பினர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM11Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m12',
        name: 'S. Deepak',
        nameTamil: 'S. தீபக்',
        designation: 'Committee Member',
        designationTamil: 'குழு உறுப்பினர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM12Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      },
      {
        id: 'tlr-m13',
        name: 'S. Dinesh',
        nameTamil: 'S. தினேஷ்',
        designation: 'Committee Member',
        designationTamil: 'குழு உறுப்பினர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: thiruvallurM13Photo,
        beltRank: '',
        experienceYears: 0,
        phone: '',
        email: '',
        address: 'Thiruvallur, Tamil Nadu',
        achievements: ['Thiruvallur District Silambam Committee']
      }
    ]
  },
  {
    id: 'tirunelveli',
    name: 'Tirunelveli',
    nameTamil: 'திருநெல்வேலி',
    code: 'TNV',
    heroBannerImage: tirunelveliLandmarkPhoto,
    heroImageCredit: {
      attribution: 'arunpnair',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tirunelveli_Nellaiappar_Temple_1.jpg',
      license: 'CC BY 2.0'
    },
    groupPhotoCaption: 'Nellaiappar Temple Gopuram, Tirunelveli',
    description: 'Deep southern martial arts heartland famous for Thamirabarani river valley Kalari-Silambam fusion and Velkambu expertise.',
    descriptionTamil: 'தாமிரபரணி ஆற்றங்கரை நெல்லை சிலம்ப சங்கம். பாரம்பரிய வேல்கம்பு மற்றும் களரி பயிற்சி பாசறை.',
    headquarters: 'VOC Stadium, Palayamkottai, Tirunelveli 627002',
    contactPerson: 'Grandmaster E. Subbiah Asan',
    contactPhone: '+91 98423 77665',
    email: 'tirunelveli@tn-silambam.org',
    mastersCount: 22,
    clubsCount: 40,
    studentCount: 2200,
    establishedYear: 1982,
    masters: [
      {
        id: 'tnv-m1',
        name: 'Grandmaster E. Subbiah Asan',
        nameTamil: 'கிராண்ட்மாஸ்டர் E. சுப்பையா ஆசான்',
        designation: 'District President & Master Examiner',
        designationTamil: 'மாவட்டத் தலைவர் & தலைமைப் பரிசோதகர்',
        districtId: 'tirunelveli',
        districtName: 'Tirunelveli',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        beltRank: '8th Dan Senior Asan',
        experienceYears: 36,
        
        phone: '+91 98423 77665',
        email: 'subbiah.tnv@tn-silambam.org',
        address: 'Palayamkottai, Tirunelveli',
        achievements: [
          'Master of Velkambu & Single Stick Combat',
          'Trained over 4,000 Southern Tamil Nadu Practitioners',
          'Lifetime Achievement Award by World Martial Arts Congress'
        ],
        isChiefMaster: true
      },
      {
        id: 'tnv-m2',
        name: 'Master C. Nellaiyappan',
        nameTamil: 'மாஸ்டர் C. நெல்லையப்பன்',
        designation: 'General Secretary',
        designationTamil: 'பொதுச் செயலாளர்',
        districtId: 'tirunelveli',
        districtName: 'Tirunelveli',
        photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        beltRank: '6th Dan Black Belt',
        experienceYears: 22,
        
        phone: '+91 98424 11223',
        email: 'nellaiyappan.tnv@tn-silambam.org',
        address: 'Tirunelveli Town',
        achievements: ['Organized Nellai Martial Arts Festival', 'National Gold Medalist in Combat Category']
      }
    ]
  }
];
