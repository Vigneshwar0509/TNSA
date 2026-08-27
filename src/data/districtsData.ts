import { District, Master } from '../types';
import chengalpattuHeroImage from '../assets/images/masters/team1.jpeg';
import cglM1Photo from '../assets/images/masters/grandmaster.jpeg';
import cglM2Photo from '../assets/images/masters/suryaceo.jpeg';


export const INITIAL_DISTRICTS: District[] = [
  {
    id: 'chengalpattu',
    name: 'Chengalpattu',
    nameTamil: 'செங்கல்பட்டை',
    code: 'CGL',
    heroBannerImage: chengalpattuHeroImage,
    groupPhotoCaption: 'Official Chengalpattu District Silambam Committee Executive Board & Grandmasters Team Photo 2026',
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
          'Organized 12 State Level Silambam Championships',
          'Gold Medalist in Surul Vaal & Velkambu (1998)',
          'National Silambam Association Certified Examiner'
        ]
      }
      // {
      //   id: 'cgl-m3',
      //   name: 'Master R. Anbarasan',
      //   nameTamil: 'மாஸ்டர் R. அன்பரசன்',
      //   designation: 'Joint Secretary',
      //   designationTamil: 'இணைச் செயலாளர்',
      //   districtId: 'chengalpattu',
      //   districtName: 'Chengalpattu',
      //   photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
      //   beltRank: '5th Dan Black Belt',
      //   experienceYears: 18,
      //   academyName: 'Mamallan Silambam Academy',
      //   phone: '+91 98840 56789',
      //   email: 'anbarasan.cgl@tn-silambam.org',
      //   address: 'ECR Road, Mahabalipuram',
      //   achievements: [
      //     'Specialist in Kuravanchi & Double Stick Alangaram',
      //     'Chengalpattu District Best Coach Award 2024'
      //   ]
      // },
      // {
      //   id: 'cgl-m4',
      //   name: 'Master M. Soundararajan',
      //   nameTamil: 'மாஸ்டர் M. சௌந்தரராஜன்',
      //   designation: 'District Treasurer',
      //   designationTamil: 'மாவட்டப் பொருளாளர்',
      //   districtId: 'chengalpattu',
      //   districtName: 'Chengalpattu',
      //   photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
      //   beltRank: '5th Dan Black Belt',
      //   experienceYears: 19,
      //   academyName: 'Palar Silambam Sangam',
      //   phone: '+91 97900 11223',
      //   email: 'soundar.treasurer@tn-silambam.org',
      //   address: 'Tambaram East Boundary, Chengalpattu Border',
      //   achievements: ['Managing 32 Affiliated Clubs in Chengalpattu', 'National Bronze Medalist 2010']
      // },
      // {
      //   id: 'cgl-m5',
      //   name: 'Master T. Selvi',
      //   nameTamil: 'மாஸ்டர் T. செல்வி',
      //   designation: 'Women Wing Coordinator & Senior Master',
      //   designationTamil: 'மகளிர் அணி ஒருங்கிணைப்பாளர்',
      //   districtId: 'chengalpattu',
      //   districtName: 'Chengalpattu',
      //   photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      //   beltRank: '5th Dan Black Belt',
      //   experienceYears: 16,
      //   academyName: 'Penmaie Veeram Silambam School',
      //   phone: '+91 96001 88776',
      //   email: 'selvi.womenwing@tn-silambam.org',
      //   address: 'Vandalur Gate, Chengalpattu',
      //   achievements: ['Trained over 1,200 female self-defense student practitioners', 'International Demonstration Gold Medalist']
      // },
      // {
      //   id: 'cgl-m6',
      //   name: 'Master P. Murugesan',
      //   nameTamil: 'மாஸ்டர் P. முருகேசன்',
      //   designation: 'Technical Director & Chief Referee',
      //   designationTamil: 'தொழில்நுட்ப இயக்குநர்',
      //   districtId: 'chengalpattu',
      //   districtName: 'Chengalpattu',
      //   photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
      //   beltRank: '6th Dan Black Belt',
      //   experienceYears: 24,
      //   academyName: 'Chola Silambam Training Center',
      //   phone: '+91 94431 77654',
      //   email: 'murugesan.tech@tn-silambam.org',
      //   address: 'Guduvanchery Central, Chengalpattu',
      //   achievements: ['Chief Technical Evaluator for Dan Grading', 'Published Silambam Manual on Kambu Sandai Rules']
      // }
    ]
  },
  {
    id: 'chennai',
    name: 'Chennai',
    nameTamil: 'சென்னை',
    code: 'CHN',
    heroBannerImage: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Chennai Capital District Silambam Association Officials and State Champions',
    description: 'Capital district headquarters leading urban Silambam academies, university championships, and national delegation selections.',
    descriptionTamil: 'தலைநகர் மாவட்ட சிலம்ப சங்கம். நகர்ப்புற பயிற்சி மையங்கள் மற்றும் தேசிய போட்டிகளுக்கான பயிற்சிகள்.',
    headquarters: 'Jawaharlal Nehru Stadium Complex, Periamet, Chennai 600003',
    contactPerson: 'Master V. Manikandan Asan',
    contactPhone: '+91 98410 99887',
    email: 'chennai@tn-silambam.org',
    mastersCount: 24,
    clubsCount: 48,
    studentCount: 2800,
    establishedYear: 1985,
    masters: [
      {
        id: 'chn-m1',
        name: 'Master V. Manikandan Asan',
        nameTamil: 'மாஸ்டர் V. மணிகண்டன் ஆசான்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'chennai',
        districtName: 'Chennai',
        photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
        beltRank: '7th Dan Black Belt',
        experienceYears: 28,
        
        phone: '+91 98410 99887',
        email: 'manikandan.chn@tn-silambam.org',
        address: 'Mylapore, Chennai',
        achievements: ['National Championship Coach 2018-2024', 'Recognized by SDAT Tamil Nadu']
      },
      {
        id: 'chn-m2',
        name: 'Master K. Baskaran',
        nameTamil: 'மாஸ்டர் K. பாஸ்கரன்',
        designation: 'General Secretary',
        designationTamil: 'பொதுச் செயலாளர்',
        districtId: 'chennai',
        districtName: 'Chennai',
        photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        beltRank: '6th Dan Black Belt',
        experienceYears: 21,
        
        phone: '+91 98402 11223',
        email: 'baskaran.chn@tn-silambam.org',
        address: 'T. Nagar, Chennai',
        achievements: ['Organized Chennai Beach Silambam Fest', 'Inter-School Tournament Director']
      },
      {
        id: 'chn-m3',
        name: 'Master S. Revathi',
        nameTamil: 'மாஸ்டர் S. ரேவதி',
        designation: 'Women Wing President & Senior Coach',
        designationTamil: 'மகளிர் அணித் தலைவர்',
        districtId: 'chennai',
        districtName: 'Chennai',
        photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
        beltRank: '5th Dan Black Belt',
        experienceYears: 17,
        
        phone: '+91 97890 33445',
        email: 'revathi.chn@tn-silambam.org',
        address: 'Anna Nagar, Chennai',
        achievements: ['State Gold Medalist in Surul Vaal', 'Self-Defense Workshop Trainer for Colleges']
      }
    ]
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore',
    nameTamil: 'கோயம்புத்தூர்',
    code: 'CBE',
    heroBannerImage: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Coimbatore Western Ghats Silambam Federation Masters & Athletes Assembly',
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
    heroBannerImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Erode District Silambam Association Executive Committee and Referee Panel',
    description: 'Bhavani river valley Silambam association upholding traditional Kuruvanji and Tukkar staff fighting styles.',
    descriptionTamil: 'ஈரோடு மாவட்ட சிலம்பக் குழு. பாரம்பரிய குளுவன்ஜி மற்றும் துக்கர் முறை பயிற்சி பாசறை.',
    headquarters: 'VOC Park Stadium, Erode 638001',
    contactPerson: 'Master M. Ganesan',
    contactPhone: '+91 98430 55667',
    email: 'erode@tn-silambam.org',
    mastersCount: 14,
    clubsCount: 22,
    studentCount: 1100,
    establishedYear: 2001,
    masters: [
      {
        id: 'erd-m1',
        name: 'Master M. Ganesan Asan',
        nameTamil: 'மாஸ்டர் M. கணேசன் ஆசான்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'erode',
        districtName: 'Erode',
        photoUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80',
        beltRank: '6th Dan Black Belt',
        experienceYears: 26,
        
        phone: '+91 98430 55667',
        email: 'ganesan.erd@tn-silambam.org',
        address: 'Bhavani Main Road, Erode',
        achievements: ['Bhavani Traditional Arts Pioneer', '3-time State Gold Medalist']
      }
    ]
  },
  {
    id: 'kanchipuram',
    name: 'Kanchipuram',
    nameTamil: 'காஞ்சிபுரம்',
    code: 'KPM',
    heroBannerImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Kanchipuram Temple City Silambam Masters & Heritage Martial Arts Delegation',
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
    heroBannerImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Karur District Silambam Committee Officers and Youth Martial Artists',
    description: 'Amaravathi riverfront Silambam center fostering junior talents, district tournaments and rural school outreach.',
    descriptionTamil: 'அமராவதி ஆற்றங்கரை சிலம்ப சங்கம். கிராமப்புற பள்ளி மாணவர் சிலம்ப பயிற்றுவிப்பு.',
    headquarters: 'Collectorate Campus, Karur 639002',
    contactPerson: 'Master T. Loganathan',
    contactPhone: '+91 94433 22110',
    email: 'karur@tn-silambam.org',
    mastersCount: 12,
    clubsCount: 19,
    studentCount: 880,
    establishedYear: 2004,
    masters: [
      {
        id: 'krr-m1',
        name: 'Master T. Loganathan Asan',
        nameTamil: 'மாஸ்டர் T. லோகநாதன் ஆசான்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'karur',
        districtName: 'Karur',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        beltRank: '6th Dan Black Belt',
        experienceYears: 23,
        
        phone: '+91 94433 22110',
        email: 'loganathan.krr@tn-silambam.org',
        address: 'Kovai Road, Karur',
        achievements: ['Rural Youth Sports Development Award', 'Trainer for 25 State Champions']
      }
    ]
  },
  {
    id: 'madurai',
    name: 'Madurai',
    nameTamil: 'மதுரை',
    code: 'MDU',
    heroBannerImage: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Madurai Cultural Capital Silambam Sangam Grandmasters & Traditional Asan Delegation',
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
    heroBannerImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Namakkal Fort District Silambam Association Officers & Coach Panel',
    description: 'Anjaneyar Fort city association specializing in Kolli Hills endurance training and stick spinning agility.',
    descriptionTamil: 'நாமக்கல் கோட்டை நகர சிலம்ப சங்கம். கொல்லிமலை வனப்பகுதி பாரம்பரியப் பயிற்சிகள்.',
    headquarters: 'Sports Council Complex, Namakkal 637001',
    contactPerson: 'Master S. Periasamy',
    contactPhone: '+91 98432 11990',
    email: 'namakkal@tn-silambam.org',
    mastersCount: 13,
    clubsCount: 20,
    studentCount: 920,
    establishedYear: 2002,
    masters: [
      {
        id: 'nmk-m1',
        name: 'Master S. Periasamy Asan',
        nameTamil: 'மாஸ்டர் S. பெரியசாமி ஆசான்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'namakkal',
        districtName: 'Namakkal',
        photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
        beltRank: '6th Dan Black Belt',
        experienceYears: 24,
        
        phone: '+91 98432 11990',
        email: 'periasamy.nmk@tn-silambam.org',
        address: 'Salem Road, Namakkal',
        achievements: ['State Level Best Coach Award 2021', 'Kolli Hills Traditional Arts Promoter']
      }
    ]
  },
  {
    id: 'nilgiris',
    name: 'Nilgiris',
    nameTamil: 'நீலகிரி',
    code: 'NLG',
    heroBannerImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Nilgiris Hill District Silambam Association Officers and Tribal Youth Athletes',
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
    heroBannerImage: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Pudukkottai Royal District Silambam Association Executive Board Photo',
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
    heroBannerImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Salem Mango City Silambam Association Committee and District Referees',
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
    heroBannerImage: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Virudhunagar District Silambam Association Officers and Champions',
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
    heroBannerImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Thiruvallur District Silambam Committee Committee Board and Master Faculty',
    description: 'Northern border district named after Saint Thiruvalluvar, promoting school curriculum integration and discipline.',
    descriptionTamil: 'திருவள்ளுவர் நற்பெயர் தாங்கிய சிலம்ப சங்கம். பள்ளிப் பருவ சிலம்பக் கல்வி வளர்ச்சி.',
    headquarters: 'JND Stadium Complex, Thiruvallur 602001',
    contactPerson: 'Master D. Jayachandran',
    contactPhone: '+91 98403 44556',
    email: 'thiruvallur@tn-silambam.org',
    mastersCount: 17,
    clubsCount: 29,
    studentCount: 1400,
    establishedYear: 1999,
    masters: [
      {
        id: 'tlr-m1',
        name: 'Master D. Jayachandran Asan',
        nameTamil: 'மாஸ்டர் D. ஜெயச்சந்திரன் ஆசான்',
        designation: 'District President',
        designationTamil: 'மாவட்டத் தலைவர்',
        districtId: 'thiruvallur',
        districtName: 'Thiruvallur',
        photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
        beltRank: '7th Dan Black Belt',
        experienceYears: 28,
        
        phone: '+91 98403 44556',
        email: 'jayachandran.tlr@tn-silambam.org',
        address: 'JN Road, Thiruvallur',
        achievements: ['School Curriculum Silambam Promoter', 'National Referee Certification Board Member']
      }
    ]
  },
  {
    id: 'tirunelveli',
    name: 'Tirunelveli',
    nameTamil: 'திருநெல்வேலி',
    code: 'TNV',
    heroBannerImage: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1600&q=80',
    groupPhotoCaption: 'Tirunelveli Thamirabarani Silambam Sangam Senior Asans and Combat Referees',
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
