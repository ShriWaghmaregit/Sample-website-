export type Lang = 'en' | 'mr' | 'hi';

export type DepartmentId =
  | 'general-medicine'
  | 'cardiology'
  | 'orthopedics'
  | 'gynecology'
  | 'pediatrics'
  | 'general-surgery'
  | 'ent'
  | 'pathology';

export type RateCategory =
  | 'all'
  | 'consultation'
  | 'lab'
  | 'treatment'
  | 'procedure'
  | 'rooms';

export type GalleryCategory = 'all' | 'hospital' | 'rooms' | 'lab' | 'doctors';

export interface DepartmentInfo {
  id: DepartmentId;
  name: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
  image: string;
  iconKey:
    | 'stethoscope'
    | 'heart'
    | 'bone'
    | 'baby'
    | 'users'
    | 'scissors'
    | 'ear'
    | 'flask';
}

export interface HospitalDoctor {
  id: string;
  name: Record<Lang, string>;
  initials: string;
  degree: string;
  departmentId: DepartmentId;
  experienceYears: number;
  fee: number;
  timing: Record<Lang, string>;
  photo?: string;
  avatarTone: string;
}

export interface HospitalRateItem {
  id: string;
  category: Exclude<RateCategory, 'all'>;
  name: Record<Lang, string>;
  rate: number;
}

export interface HealthPackage {
  id: string;
  name: Record<Lang, string>;
  price: number;
  oldPrice: number;
  tests: Record<Lang, string[]>;
  recommendedFor: Record<Lang, string>;
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  image: string;
  positionClass?: string;
}

export interface PatientReview {
  id: string;
  patientName: string;
  area: string;
  rating: number;
  departmentId: DepartmentId;
  review: string;
}

export interface TimeSlot {
  id: string;
  label: string;
  booked: boolean;
}

export const HOSPITAL_REG_NO = 'MH-HOSPITAL-2026-000123';
export const HOSPITAL_VALIDITY = '31/12/2028';

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    id: 'general-medicine',
    name: {
      en: 'General Medicine',
      mr: 'जनरल मेडिसिन',
      hi: 'जनरल मेडिसिन',
    },
    shortDesc: {
      en: 'Diagnosis & care for fever, diabetes, BP, thyroid & lifestyle conditions.',
      mr: 'ताप, मधुमेह, रक्तदाब, थायरॉईड व सर्वसाधारण आजारांवर तज्ञ उपचार.',
      hi: 'बुखार, मधुमेह, रक्तचाप, थायरॉइड व सामान्य रोगों का विशेषज्ञ उपचार।',
    },
    image: '/images/hero-consultation.jpg',
    iconKey: 'stethoscope',
  },
  {
    id: 'cardiology',
    name: {
      en: 'Cardiology (Heart)',
      mr: 'हृदयरोग विभाग (कार्डिओलॉजी)',
      hi: 'हृदय रोग विभाग (कार्डियोलॉजी)',
    },
    shortDesc: {
      en: 'ECG, 2D Echo, blood pressure management & cardiac risk screening.',
      mr: 'ईसीजी, २डी इको, हृदय तपासणी व उच्च रक्तदाब व्यवस्थापन.',
      hi: 'ईसीजी, 2डी इको, हृदय जांच और रक्तचाप प्रबंधन।',
    },
    image: '/images/hospital-cardiology.jpg',
    iconKey: 'heart',
  },
  {
    id: 'orthopedics',
    name: {
      en: 'Orthopedics (Bone & Joint)',
      mr: 'अस्थिरोग विभाग (ऑर्थोपेडिक्स)',
      hi: 'हड्डी एवं जोड़ रोग विभाग',
    },
    shortDesc: {
      en: 'Fracture care, knee & back pain treatment, joint injury rehabilitation.',
      mr: 'फ्रॅक्चर, गुडघेदुखी, कंबरदुखी व सांध्यांच्या विकारांवर उपचार.',
      hi: 'फ्रैक्चर, घुटने व कमर दर्द और जोड़ों की चोट का उपचार।',
    },
    image: '/images/hospital-icu.jpg',
    iconKey: 'bone',
  },
  {
    id: 'gynecology',
    name: {
      en: 'Gynecology (Women Care)',
      mr: 'स्त्रीरोग व प्रसूतीशास्त्र',
      hi: 'स्त्री रोग एवं प्रसूति विभाग',
    },
    shortDesc: {
      en: 'Antenatal checkups, maternity care, PCOS & women wellness support.',
      mr: 'गरोदरपण तपासणी, प्रसूती सेवा व महिलांचे आरोग्य मार्गदर्शन.',
      hi: 'गर्भावस्था जांच, प्रसूति देखभाल और महिला स्वास्थ्य परामर्श।',
    },
    image: '/images/hospital-room.jpg',
    iconKey: 'users',
  },
  {
    id: 'pediatrics',
    name: {
      en: 'Pediatrics (Child Care)',
      mr: 'बालरोग विभाग (पेडियाट्रिक्स)',
      hi: 'बाल रोग विभाग (पीडियाट्रिक्स)',
    },
    shortDesc: {
      en: 'Newborn care, immunizations, growth tracking & seasonal child illness.',
      mr: 'नवजात बालकांची काळजी, लसीकरण व लहान मुलांचे सर्व आजार.',
      hi: 'नवजात देखभाल, टीकाकरण, विकास जांच और मौसमी रोग उपचार।',
    },
    image: '/images/hospital-lounge.jpg',
    iconKey: 'baby',
  },
  {
    id: 'general-surgery',
    name: {
      en: 'General Surgery',
      mr: 'जनरल सर्जरी (शल्यचिकित्सा)',
      hi: 'जनरल सर्जरी (शल्य चिकित्सा)',
    },
    shortDesc: {
      en: 'Modular OT procedures, hernia, appendix & laparoscopic day-care surgery.',
      mr: 'मॉड्युलर ओटीमध्ये हर्निया, अपेंडिक्स व दुर्बिणीद्वारे शस्त्रक्रिया.',
      hi: 'मॉड्यूलर ओटी में हर्निया, अपेंडिक्स व लैप्रोस्कोपिक सर्जरी।',
    },
    image: '/images/hospital-ot.jpg',
    iconKey: 'scissors',
  },
  {
    id: 'ent',
    name: {
      en: 'ENT (Ear, Nose, Throat)',
      mr: 'कान, नाक, घसा (ENT)',
      hi: 'कान, नाक, गला (ENT)',
    },
    shortDesc: {
      en: 'Sinus, allergy, tonsil, ear infection & hearing evaluation services.',
      mr: 'सायनस, अ‍ॅलर्जी, टॉन्सिल्स व कानाच्या विकारांची अचूक तपासणी.',
      hi: 'साइनस, एलर्जी, टॉन्सिल, कान संक्रमण व श्रवण जांच सेवाएं।',
    },
    image: '/images/hero-consultation.jpg',
    iconKey: 'ear',
  },
  {
    id: 'pathology',
    name: {
      en: 'Pathology & Lab',
      mr: 'पॅथॉलॉजी व लॅब तपासणी',
      hi: 'पैथोलॉजी एवं लैब जांच',
    },
    shortDesc: {
      en: 'Automated blood testing, thyroid, lipid panel, X-Ray & sonography.',
      mr: 'संपूर्ण रक्त तपासणी, थायरॉईड, एक्स-रे व सोनोग्राफी सुविधा.',
      hi: 'स्वचालित रक्त जांच, थायरॉइड, एक्स-रे और सोनोग्राफी सुविधा।',
    },
    image: '/images/clinic-lab.jpg',
    iconKey: 'flask',
  },
];

export const HOSPITAL_DOCTORS: HospitalDoctor[] = [
  {
    id: 'dr-rahul',
    name: { en: 'Dr. Rahul Deshmukh', mr: 'डॉ. राहुल देशमुख', hi: 'डॉ. राहुल देशमुख' },
    initials: 'RD',
    degree: 'MBBS MD',
    departmentId: 'general-medicine',
    experienceYears: 12,
    fee: 300,
    timing: {
      en: 'Mon–Sat: 9 AM–2 PM & 5 PM–9 PM',
      mr: 'सोम–शनि: स. ९–२ व सा. ५–९',
      hi: 'सोम–शनि: सु. 9–2 व शा. 5–9',
    },
    photo: '/images/doctor-rahul.jpg',
    avatarTone: 'bg-teal-100 text-teal-800',
  },
  {
    id: 'dr-priya',
    name: { en: 'Dr. Priya Sharma', mr: 'डॉ. प्रिया शर्मा', hi: 'डॉ. प्रिया शर्मा' },
    initials: 'PS',
    degree: 'MBBS MD DM',
    departmentId: 'cardiology',
    experienceYears: 15,
    fee: 800,
    timing: {
      en: 'Mon–Sat: 10 AM–2 PM & 6 PM–9 PM',
      mr: 'सोम–शनि: स. १०–२ व सा. ६–९',
      hi: 'सोम–शनि: सु. 10–2 व शा. 6–9',
    },
    photo: '/images/doctor-sneha.jpg',
    avatarTone: 'bg-rose-100 text-rose-800',
  },
  {
    id: 'dr-amit',
    name: { en: 'Dr. Amit Patil', mr: 'डॉ. अमित पाटील', hi: 'डॉ. अमित पाटिल' },
    initials: 'AP',
    degree: 'MBBS MS Ortho',
    departmentId: 'orthopedics',
    experienceYears: 10,
    fee: 600,
    timing: {
      en: 'Mon–Sat: 9:30 AM–1:30 PM & 5 PM–8:30 PM',
      mr: 'सोम–शनि: स. ९:३०–१:३० व सा. ५–८:३०',
      hi: 'सोम–शनि: सु. 9:30–1:30 व शा. 5–8:30',
    },
    avatarTone: 'bg-slate-200 text-slate-800',
  },
  {
    id: 'dr-sneha',
    name: { en: 'Dr. Sneha Kulkarni', mr: 'डॉ. स्नेहा कुलकर्णी', hi: 'डॉ. स्नेहा कुलकर्णी' },
    initials: 'SK',
    degree: 'MBBS MS',
    departmentId: 'gynecology',
    experienceYears: 11,
    fee: 500,
    timing: {
      en: 'Mon–Sat: 10 AM–2 PM & 5 PM–8 PM',
      mr: 'सोम–शनि: स. १०–२ व सा. ५–८',
      hi: 'सोम–शनि: सु. 10–2 व शा. 5–8',
    },
    photo: '/images/doctor-sneha.jpg',
    avatarTone: 'bg-emerald-100 text-emerald-800',
  },
  {
    id: 'dr-vikram',
    name: { en: 'Dr. Vikram Jadhav', mr: 'डॉ. विक्रम जाधव', hi: 'डॉ. विक्रम जाधव' },
    initials: 'VJ',
    degree: 'MBBS MD',
    departmentId: 'pediatrics',
    experienceYears: 9,
    fee: 400,
    timing: {
      en: 'Mon–Sat: 9 AM–1 PM & 5:30 PM–9:30 PM',
      mr: 'सोम–शनि: स. ९–१ व सा. ५:३०–९:३०',
      hi: 'सोम–शनि: सु. 9–1 व शा. 5:30–9:30',
    },
    avatarTone: 'bg-sky-100 text-sky-800',
  },
  {
    id: 'dr-sanjay',
    name: { en: 'Dr. Sanjay Pawar', mr: 'डॉ. संजय पवार', hi: 'डॉ. संजय पवार' },
    initials: 'SP',
    degree: 'MBBS MS',
    departmentId: 'general-surgery',
    experienceYears: 14,
    fee: 600,
    timing: {
      en: 'Mon–Sat: 11 AM–2 PM & 6 PM–9 PM',
      mr: 'सोम–शनि: स. ११–२ व सा. ६–९',
      hi: 'सोम–शनि: सु. 11–2 व शा. 6–9',
    },
    photo: '/images/doctor-rahul.jpg',
    avatarTone: 'bg-cyan-100 text-cyan-900',
  },
  {
    id: 'dr-neha',
    name: { en: 'Dr. Neha Joshi', mr: 'डॉ. नेहा जोशी', hi: 'डॉ. नेहा जोशी' },
    initials: 'NJ',
    degree: 'MBBS MS ENT',
    departmentId: 'ent',
    experienceYears: 8,
    fee: 500,
    timing: {
      en: 'Mon–Sat: 10 AM–1:30 PM & 5 PM–8 PM',
      mr: 'सोम–शनि: स. १०–१:३० व सा. ५–८',
      hi: 'सोम–शनि: सु. 10–1:30 व शा. 5–8',
    },
    avatarTone: 'bg-amber-100 text-amber-900',
  },
  {
    id: 'dr-kiran',
    name: { en: 'Dr. Kiran Mane', mr: 'डॉ. किरण माने', hi: 'डॉ. किरण माने' },
    initials: 'KM',
    degree: 'MBBS MD Pathology',
    departmentId: 'pathology',
    experienceYears: 10,
    fee: 300,
    timing: {
      en: 'Mon–Sat: 8 AM–2 PM & 4 PM–8 PM',
      mr: 'सोम–शनि: स. ८–२ व दु. ४–८',
      hi: 'सोम–शनि: सु. 8–2 व शा. 4–8',
    },
    avatarTone: 'bg-teal-100 text-teal-900',
  },
  {
    id: 'dr-rohit',
    name: { en: 'Dr. Rohit Shinde', mr: 'डॉ. रोहित शिंदे', hi: 'डॉ. रोहित शिंदे' },
    initials: 'RS',
    degree: 'MBBS MD',
    departmentId: 'general-medicine',
    experienceYears: 7,
    fee: 300,
    timing: {
      en: 'Mon–Sat: 9 AM–2 PM & 6 PM–10 PM',
      mr: 'सोम–शनि: स. ९–२ व सा. ६–१०',
      hi: 'सोम–शनि: सु. 9–2 व रा. 6–10',
    },
    avatarTone: 'bg-emerald-100 text-emerald-900',
  },
  {
    id: 'dr-anjali',
    name: { en: 'Dr. Anjali Desai', mr: 'डॉ. अंजली देसाई', hi: 'डॉ. अंजलि देसाई' },
    initials: 'AD',
    degree: 'MBBS DGO',
    departmentId: 'gynecology',
    experienceYears: 9,
    fee: 500,
    timing: {
      en: 'Mon–Sat: 9:30 AM–1:30 PM & 5 PM–8:30 PM',
      mr: 'सोम–शनि: स. ९:३०–१:३० व सा. ५–८:३०',
      hi: 'सोम–शनि: सु. 9:30–1:30 व शा. 5–8:30',
    },
    avatarTone: 'bg-indigo-100 text-indigo-900',
  },
];

export const INITIAL_HOSPITAL_RATES: HospitalRateItem[] = [
  // Consultation
  { id: 'c-gen', category: 'consultation', name: { en: 'General Consultation', mr: 'सामान्य तपासणी', hi: 'सामान्य परामर्श' }, rate: 300 },
  { id: 'c-fol', category: 'consultation', name: { en: 'Follow-up Consultation', mr: 'फॉलो-अप तपासणी', hi: 'फॉलो-अप परामर्श' }, rate: 150 },
  { id: 'c-spe', category: 'consultation', name: { en: 'Specialist Consultation', mr: 'तज्ञ डॉक्टर तपासणी', hi: 'विशेषज्ञ परामर्श' }, rate: 500 },
  { id: 'c-emg', category: 'consultation', name: { en: 'Emergency Consultation', mr: 'आपत्कालीन तपासणी', hi: 'आपातकालीन परामर्श' }, rate: 700 },

  // Lab Tests
  { id: 'l-cbc', category: 'lab', name: { en: 'CBC (Complete Blood Count)', mr: 'सीबीसी (संपूर्ण रक्त तपासणी)', hi: 'सीबीसी (संपूर्ण रक्त जांच)' }, rate: 350 },
  { id: 'l-bs', category: 'lab', name: { en: 'Blood Sugar', mr: 'रक्तातील साखर तपासणी', hi: 'ब्लड शुगर जांच' }, rate: 120 },
  { id: 'l-hba1c', category: 'lab', name: { en: 'HbA1c', mr: 'एचबीए१सी (३ महिन्यांची सरासरी साखर)', hi: 'एचबीए1सी (3 महीने की औसत शुगर)' }, rate: 550 },
  { id: 'l-lipid', category: 'lab', name: { en: 'Lipid Profile', mr: 'लिपिड प्रोफाइल (कोलेस्ट्रॉल)', hi: 'लिपिड प्रोफाइल (कोलेस्ट्रॉल)' }, rate: 700 },
  { id: 'l-thyroid', category: 'lab', name: { en: 'Thyroid Profile', mr: 'थायरॉईड प्रोफाइल (T3 T4 TSH)', hi: 'थायरॉइड प्रोफाइल (T3 T4 TSH)' }, rate: 600 },
  { id: 'l-ecg', category: 'lab', name: { en: 'ECG', mr: 'ईसीजी (हृदयाची तपासणी)', hi: 'ईसीजी (हृदय जांच)' }, rate: 400 },
  { id: 'l-xray', category: 'lab', name: { en: 'X-Ray', mr: 'एक्स-रे (डिजिटल)', hi: 'एक्स-रे (डिजिटल)' }, rate: 500 },
  { id: 'l-sono', category: 'lab', name: { en: 'Sonography', mr: 'सोनोग्राफी (अल्ट्रासाउंड)', hi: 'सोनोग्राफी (अल्ट्रासाउंड)' }, rate: 900 },

  // Treatments
  { id: 't-iv', category: 'treatment', name: { en: 'IV Fluids', mr: 'सलाईन लावणे (IV फ्लुइड्स)', hi: 'आईवी फ्लूइड्स (सलाइन)' }, rate: 600 },
  { id: 't-inj', category: 'treatment', name: { en: 'Injection', mr: 'इंजेक्शन (IM/IV)', hi: 'इंजेक्शन (IM/IV)' }, rate: 150 },
  { id: 't-neb', category: 'treatment', name: { en: 'Nebulisation', mr: 'नेब्युलायझेशन (वाफ देणे)', hi: 'नेब्युलाइजेशन (भाप देना)' }, rate: 250 },
  { id: 't-dres', category: 'treatment', name: { en: 'Dressing', mr: 'ड्रेसिंग (मलमपट्टी)', hi: 'ड्रेसिंग (मरहम-पट्टी)' }, rate: 200 },
  { id: 't-stitch', category: 'treatment', name: { en: 'Stitching (per stitch)', mr: 'टाके घालणे (प्रति टाका)', hi: 'टांके लगाना (प्रति टांका)' }, rate: 300 },

  // Procedures / Rooms
  { id: 'r-ward', category: 'rooms', name: { en: 'General Ward (per day)', mr: 'जनरल वॉर्ड (प्रति दिन)', hi: 'जनरल वार्ड (प्रति दिन)' }, rate: 1000 },
  { id: 'r-semi', category: 'rooms', name: { en: 'Semi-Private Room (per day)', mr: 'सेमी-प्रायव्हेट रूम (प्रति दिन)', hi: 'सेमी-प्राइवेट रूम (प्रति दिन)' }, rate: 2000 },
  { id: 'r-priv', category: 'rooms', name: { en: 'Private Room (per day)', mr: 'प्रायव्हेट रूम (प्रति दिन)', hi: 'प्राइवेट रूम (प्रति दिन)' }, rate: 3500 },
  { id: 'r-icu', category: 'rooms', name: { en: 'ICU (per day)', mr: 'आयसीयू / अतिदक्षता विभाग (प्रति दिन)', hi: 'आईसीयू (प्रति दिन)' }, rate: 6000 },
  { id: 'p-oxy', category: 'procedure', name: { en: 'Oxygen (per hour)', mr: 'ऑक्सिजन सेवा (प्रति तास)', hi: 'ऑक्सीजन सेवा (प्रति घंटा)' }, rate: 200 },
  { id: 'p-amb', category: 'procedure', name: { en: 'Ambulance (within city)', mr: 'रुग्णवाहिका (शहरांतर्गत)', hi: 'एम्बुलेंस (शहर के भीतर)' }, rate: 800 },
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'pkg-basic',
    name: {
      en: 'Basic Health Checkup',
      mr: 'बेसिक आरोग्य तपासणी पॅकेज',
      hi: 'बेसिक हेल्थ चेकअप पैकेज',
    },
    price: 999,
    oldPrice: 1999,
    recommendedFor: { en: 'Annual wellness screening', mr: 'वार्षिक नियमित तपासणी', hi: 'वार्षिक नियमित जांच' },
    tests: {
      en: ['CBC', 'Sugar', 'Urine', 'ECG', 'Doctor Consultation'],
      mr: ['सीबीसी (रक्त तपासणी)', 'साखर तपासणी', 'लघवी तपासणी', 'ईसीजी', 'डॉक्टर सल्ला'],
      hi: ['सीबीसी (रक्त जांच)', 'ब्लड शुगर', 'यूरिन टेस्ट', 'ईसीजी', 'डॉक्टर परामर्श'],
    },
  },
  {
    id: 'pkg-full',
    name: {
      en: 'Full Body Checkup',
      mr: 'संपूर्ण शरीर तपासणी पॅकेज',
      hi: 'फुल बॉडी चेकअप पैकेज',
    },
    price: 1999,
    oldPrice: 3999,
    recommendedFor: { en: 'Complete preventive care', mr: 'सर्वसमावेशक आरोग्य तपासणी', hi: 'संपूर्ण निवारक जांच' },
    tests: {
      en: ['CBC', 'Sugar', 'HbA1c', 'Lipid', 'Thyroid', 'Liver', 'Kidney', 'ECG', 'X-Ray'],
      mr: ['सीबीसी', 'साखर', 'एचबीए१सी', 'लिपिड', 'थायरॉईड', 'लिव्हर', 'किडनी', 'ईसीजी', 'एक्स-रे'],
      hi: ['सीबीसी', 'शुगर', 'एचबीए1सी', 'लिपिड', 'थायरॉइड', 'लिवर', 'किडनी', 'ईसीजी', 'एक्स-रे'],
    },
  },
  {
    id: 'pkg-heart',
    name: {
      en: 'Heart Care Package',
      mr: 'हृदय आरोग्य तपासणी पॅकेज',
      hi: 'हार्ट केयर पैकेज',
    },
    price: 2499,
    oldPrice: 4999,
    recommendedFor: { en: 'Adults 35+ & BP patients', mr: '३५ वर्षांवरील व रक्तदाब रुग्ण', hi: '35+ आयु व बीपी रोगी' },
    tests: {
      en: ['ECG', '2D Echo', 'Lipid Profile', 'Sugar', 'BP', 'Cardiologist Consultation'],
      mr: ['ईसीजी', '२डी इको', 'लिपिड प्रोफाइल', 'साखर', 'रक्तदाब (BP)', 'हृदयरोग तज्ञ सल्ला'],
      hi: ['ईसीजी', '2डी इको', 'लिपिड प्रोफाइल', 'शुगर', 'बीपी', 'कार्डियोलॉजिस्ट परामर्श'],
    },
  },
  {
    id: 'pkg-diabetes',
    name: {
      en: 'Diabetes Care Package',
      mr: 'मधुमेह काळजी पॅकेज',
      hi: 'डायबिटीज केयर पैकेज',
    },
    price: 1499,
    oldPrice: 2999,
    recommendedFor: { en: 'Diabetic monitoring', mr: 'मधुमेह नियंत्रण व देखभाल', hi: 'मधुमेह निगरानी एवं देखभाल' },
    tests: {
      en: ['Fasting Sugar', 'PP Sugar', 'HbA1c', 'Kidney Test', 'Eye Checkup'],
      mr: ['उपाशी पोटी साखर', 'जेवणानंतर साखर', 'एचबीए१सी', 'किडनी तपासणी', 'डोळ्यांची तपासणी'],
      hi: ['फास्टिंग शुगर', 'पीपी शुगर', 'एचबीए1सी', 'किडनी जांच', 'नेत्र जांच'],
    },
  },
];

export const INSURANCE_PARTNERS = [
  'Star Health',
  'HDFC ERGO',
  'ICICI Lombard',
  'Bajaj Allianz',
  'Care Health',
  'Niva Bupa',
  'Ayushman Bharat',
  'Mahatma Phule Jan Arogya Yojana',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    category: 'hospital',
    title: { en: 'Main Hospital Campus', mr: 'मुख्य रुग्णालय इमारत', hi: 'मुख्य अस्पताल परिसर' },
    subtitle: { en: 'Modern 5-storey healthcare facility', mr: 'आधुनिक ५ मजली आरोग्य इमारत', hi: 'आधुनिक 5 मंजिला स्वास्थ्य भवन' },
    image: '/images/hospital-hero.jpg',
  },
  {
    id: 'g-2',
    category: 'hospital',
    title: { en: 'Reception & Waiting Lounge', mr: 'रिसेप्शन आणि प्रतीक्षालय', hi: 'रिसेप्शन एवं प्रतीक्षा क्षेत्र' },
    subtitle: { en: 'Spacious, sunlit OPD lounge', mr: 'प्रशस्त आणि प्रकाशमान प्रतीक्षालय', hi: 'विशाल व स्वच्छ प्रतीक्षालय' },
    image: '/images/hospital-lounge.jpg',
  },
  {
    id: 'g-3',
    category: 'rooms',
    title: { en: 'Intensive Care Unit (ICU)', mr: 'अतिदक्षता विभाग (ICU)', hi: 'गहन चिकित्सा इकाई (ICU)' },
    subtitle: { en: '24x7 monitored critical care beds', mr: '२४x७ देखरेखीखालील आयसीयू बेड', hi: '24x7 मॉनिटरिंग वाले आईसीयू बेड' },
    image: '/images/hospital-icu.jpg',
  },
  {
    id: 'g-4',
    category: 'hospital',
    title: { en: 'Modular Operation Theatre', mr: 'मॉड्युलर ऑपरेशन थिएटर', hi: 'मॉड्यूलर ऑपरेशन थिएटर' },
    subtitle: { en: 'Sterile surgical suite with LED dome lights', mr: 'निर्जंतुक आधुनिक शस्त्रक्रिया कक्ष', hi: 'अत्याधुनिक निर्जीवाणुरहित शल्य कक्ष' },
    image: '/images/hospital-ot.jpg',
  },
  {
    id: 'g-5',
    category: 'rooms',
    title: { en: 'Private Inpatient Suite', mr: 'प्रायव्हेट रुग्ण कक्ष', hi: 'प्राइवेट रोगी कमरा' },
    subtitle: { en: 'Sunlit recovery room with attendant sofa', mr: 'शांत व आरामदायी प्रायव्हेट रूम', hi: 'शांत और आरामदायक प्राइवेट रूम' },
    image: '/images/hospital-room.jpg',
  },
  {
    id: 'g-6',
    category: 'lab',
    title: { en: 'Automated Pathology Lab', mr: 'पॅथॉलॉजी व रक्त तपासणी लॅब', hi: 'पैथोलॉजी एवं रक्त जांच लैब' },
    subtitle: { en: 'Fast & accurate diagnostic reporting', mr: 'अचूक आणि वेगवान लॅब रिपोर्ट', hi: 'सटीक एवं त्वरित जांच रिपोर्ट' },
    image: '/images/clinic-lab.jpg',
  },
  {
    id: 'g-7',
    category: 'lab',
    title: { en: 'Cardiology & 2D Echo Suite', mr: 'कार्डिओलॉजी व २डी इको कक्ष', hi: 'कार्डियोलॉजी एवं 2डी इको कक्ष' },
    subtitle: { en: 'Heart imaging and ultrasound unit', mr: 'हृदय तपासणी व अल्ट्रासाउंड कक्ष', hi: 'हृदय इमेजिंग एवं अल्ट्रासाउंड इकाई' },
    image: '/images/hospital-cardiology.jpg',
  },
  {
    id: 'g-8',
    category: 'doctors',
    title: { en: 'OPD Consultation Cabin', mr: 'ओपीडी तपासणी कक्ष', hi: 'ओपीडी परामर्श कक्ष' },
    subtitle: { en: 'Private one-on-one doctor consultation', mr: 'अनुभवी डॉक्टरांचे वैयक्तिक मार्गदर्शन', hi: 'डॉक्टर के साथ व्यक्तिगत परामर्श' },
    image: '/images/hero-consultation.jpg',
  },
  {
    id: 'g-9',
    category: 'doctors',
    title: { en: 'Senior Physician Rounds', mr: 'वरिष्ठ डॉक्टर पथक', hi: 'वरिष्ठ चिकित्सक दल' },
    subtitle: { en: 'Dr. Rahul Deshmukh · General Medicine', mr: 'डॉ. राहुल देशमुख · जनरल मेडिसिन', hi: 'डॉ. राहुल देशमुख · जनरल मेडिसिन' },
    image: '/images/doctor-rahul.jpg',
    positionClass: 'object-top',
  },
  {
    id: 'g-10',
    category: 'doctors',
    title: { en: 'Specialist Consultation Team', mr: 'तज्ञ महिला डॉक्टर पथक', hi: 'विशेषज्ञ महिला चिकित्सक' },
    subtitle: { en: 'Dedicated women & cardiac care', mr: 'महिला व हृदय आरोग्य सेवा', hi: 'महिला एवं हृदय स्वास्थ्य सेवा' },
    image: '/images/doctor-sneha.jpg',
    positionClass: 'object-top',
  },
  {
    id: 'g-11',
    category: 'rooms',
    title: { en: 'Semi-Private Recovery Wing', mr: 'सेमी-प्रायव्हेट वॉर्ड', hi: 'सेमी-प्राइवेट रिकवरी कक्ष' },
    subtitle: { en: 'Clean twin-sharing hospital beds', mr: 'स्वच्छ व हवेशीर रुग्णालय कक्ष', hi: 'स्वच्छ व हवादार वार्ड' },
    image: '/images/hospital-room.jpg',
    positionClass: 'object-right',
  },
  {
    id: 'g-12',
    category: 'hospital',
    title: { en: '24x7 Emergency & Ambulance Bay', mr: '२४x७ आपत्कालीन व रुग्णवाहिका सेवा', hi: '24x7 आपातकालीन एवं एम्बुलेंस सेवा' },
    subtitle: { en: 'Quick-access hospital entrance portico', mr: 'त्वरित उपचारांसाठी प्रवेशद्वार', hi: 'त्वरित उपचार हेतु मुख्य प्रवेश' },
    image: '/images/hospital-hero.jpg',
    positionClass: 'object-bottom',
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  { id: 'rev-1', patientName: 'Ramesh P.', area: 'Shivaji Nagar', rating: 5, departmentId: 'general-medicine', review: 'Very clean hospital. Doctor explained everything properly. Rate card was clear, no extra charges.' },
  { id: 'rev-2', patientName: 'Sunita K.', area: 'CIDCO', rating: 5, departmentId: 'gynecology', review: 'Staff was very polite and supportive throughout our checkups. Rooms are neat and peaceful.' },
  { id: 'rev-3', patientName: 'Suresh M.', area: 'Station Road', rating: 5, departmentId: 'cardiology', review: 'Got my ECG and 2D Echo done the same afternoon. Cardiologist gave honest guidance.' },
  { id: 'rev-4', patientName: 'Priyanka D.', area: 'Garkheda', rating: 5, departmentId: 'pediatrics', review: 'Best care for small children. Waiting token display saved us a lot of time.' },
  { id: 'rev-5', patientName: 'Nitin B.', area: 'Kranti Chowk', rating: 5, departmentId: 'orthopedics', review: 'Knee fracture treatment was smooth and billing matched the published rate card exactly.' },
  { id: 'rev-6', patientName: 'Meena S.', area: 'Osmanpura', rating: 5, departmentId: 'pathology', review: 'Blood test reports arrived quickly and lab technicians were gentle with elderly patients.' },
  { id: 'rev-7', patientName: 'Rajesh G.', area: 'Beed Bypass', rating: 5, departmentId: 'general-surgery', review: 'Modular OT and nursing care were excellent. Recovery in the private room felt comfortable.' },
  { id: 'rev-8', patientName: 'Kavita N.', area: 'Samarth Nagar', rating: 5, departmentId: 'ent', review: 'My sinus issue improved within a week. Doctor listened patiently without rushing.' },
  { id: 'rev-9', patientName: 'Anil J.', area: 'Ulkanagari', rating: 4, departmentId: 'general-medicine', review: 'Good location near bus stand and transparent fees displayed in Marathi, Hindi and English.' },
  { id: 'rev-10', patientName: 'Pooja W.', area: 'Nirala Bazar', rating: 5, departmentId: 'gynecology', review: 'Clean maternity wing and caring doctors. Felt safe and well informed at every step.' },
  { id: 'rev-11', patientName: 'Ganesh R.', area: 'Padegaon', rating: 5, departmentId: 'cardiology', review: 'Booked the Heart Care Package and all tests finished smoothly within two hours.' },
  { id: 'rev-12', patientName: 'Deepali T.', area: 'Jadhavwadi', rating: 5, departmentId: 'pediatrics', review: 'Friendly staff, tidy waiting area, and very reasonable consultation fees.' },
];

export const TIME_SLOTS: TimeSlot[] = [
  { id: '09:00', label: '9:00 AM', booked: false },
  { id: '09:30', label: '9:30 AM', booked: true },
  { id: '10:00', label: '10:00 AM', booked: false },
  { id: '11:00', label: '11:00 AM', booked: false },
  { id: '17:00', label: '5:00 PM', booked: false },
  { id: '18:00', label: '6:00 PM', booked: true },
  { id: '19:00', label: '7:00 PM', booked: false },
  { id: '20:00', label: '8:00 PM', booked: false },
];

export interface HospitalTranslations {
  hospitalName: string;
  tagline: string;
  address: string;
  timingShort: string;
  timingFull: string;
  emergency24x7: string;
  nav: {
    home: string;
    departments: string;
    doctors: string;
    rateCard: string;
    packages: string;
    gallery: string;
    reviews: string;
    contact: string;
    emergencyBtn: string;
  };
  hero: {
    kicker: string;
    heading: string;
    subheading: string;
    bookBtn: string;
    deptBtn: string;
    badges: [string, string, string];
    stats: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ];
  };
  departments: {
    heading: string;
    subheading: string;
    viewDoctors: string;
  };
  doctors: {
    heading: string;
    subheading: string;
    allTab: string;
    expSuffix: string;
    feeLabel: string;
    bookBtn: string;
    countLabel: string;
  };
  certificate: {
    noticeTitle: string;
    noticeBody: string;
    heading: string;
    subheading: string;
    govHeader: string;
    stateLine: string;
    certTitle: string;
    hospitalLabel: string;
    regNoLabel: string;
    validityLabel: string;
    authorityLabel: string;
    authorityValue: string;
    addressLabel: string;
    sampleWatermark: string;
    viewBtn: string;
    closeBtn: string;
    disclaimer: string;
    activeStatus: string;
  };
  rateCard: {
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    tabs: Record<RateCategory, string>;
    colService: string;
    colCategory: string;
    colRate: string;
    noResults: string;
    noteTitle: string;
    noteBody: string;
  };
  packages: {
    heading: string;
    subheading: string;
    includesLabel: string;
    bookBtn: string;
    saveTag: string;
  };
  insurance: {
    heading: string;
    subheading: string;
    disclaimer: string;
  };
  token: {
    heading: string;
    subheading: string;
    nowServing: string;
    nextToken: string;
    waitingCount: string;
    estTime: string;
    minutes: string;
    patients: string;
    simulateBtn: string;
    resetBtn: string;
    demoNote: string;
    doneMsg: string;
  };
  gallery: {
    heading: string;
    subheading: string;
    tabs: Record<GalleryCategory, string>;
    prevBtn: string;
    nextBtn: string;
    closeBtn: string;
  };
  reviews: {
    heading: string;
    ratingSummary: string;
    countSummary: string;
    note: string;
  };
  booking: {
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    deptLabel: string;
    doctorLabel: string;
    dateLabel: string;
    slotLabel: string;
    bookedTag: string;
    reasonLabel: string;
    reasonPlaceholder: string;
    submitBtn: string;
    errorRequired: string;
    errorMobile: string;
    successTitle: string;
    successSub: string;
    tokenLabel: string;
    whatsappConfirmBtn: string;
    closeBtn: string;
  };
  whatsappBanner: {
    heading: string;
    subheading: string;
    btnLabel: string;
  };
  contact: {
    heading: string;
    subheading: string;
    addressLabel: string;
    opdLabel: string;
    emergencyLabel: string;
    deptsLabel: string;
    mapTitle: string;
    mapNote: string;
    directionsBtn: string;
  };
  admin: {
    title: string;
    subtitle: string;
    note: string;
    saveBtn: string;
    savedToast: string;
    resetBtn: string;
    closeBtn: string;
    serviceHeader: string;
    rateHeader: string;
  };
  footer: {
    quickLinks: string;
    visitTitle: string;
    regLabel: string;
    disclaimer: string;
    credit: string;
    adminDemoBtn: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
    book: string;
  };
  demoPopup: {
    title: string;
    message: string;
    note: string;
    closeBtn: string;
  };
}

export const HOSPITAL_TRANSLATIONS: Record<Lang, HospitalTranslations> = {
  en: {
    hospitalName: 'Aarogya Multispeciality Hospital',
    tagline: 'Trusted Care For Your Family',
    address: 'Main Road, Near Bus Stand, Maharashtra - 431001 (Sample Address)',
    timingShort: 'OPD: Mon–Sat, 9 AM–2 PM & 5 PM–10 PM',
    timingFull: 'OPD Mon to Sat: 9:00 AM to 2:00 PM & 5:00 PM to 10:00 PM',
    emergency24x7: '24x7 Emergency Available',
    nav: {
      home: 'Home',
      departments: 'Departments',
      doctors: 'Doctors',
      rateCard: 'Rate Card',
      packages: 'Packages',
      gallery: 'Gallery',
      reviews: 'Reviews',
      contact: 'Contact',
      emergencyBtn: '24x7 EMERGENCY',
    },
    hero: {
      kicker: 'Reg. No: MH-HOSPITAL-2026-000123 (SAMPLE)',
      heading: 'Trusted Multispeciality Hospital Care For Your Family',
      subheading:
        'A 50+ bed modern healthcare facility offering 24x7 emergency support, 10+ medical departments, cashless insurance, and published transparent rates in English, Marathi & Hindi.',
      bookBtn: 'Book Appointment',
      deptBtn: 'View Departments',
      badges: [
        'Govt. Registered',
        'Transparent Rate Card in 3 Languages',
        'Cashless Insurance Available',
      ],
      stats: [
        { value: '50+', label: 'Beds' },
        { value: '15+', label: 'Doctors' },
        { value: '10+', label: 'Departments' },
        { value: '25000+', label: 'Happy Patients' },
      ],
    },
    departments: {
      heading: 'Our Departments',
      subheading: 'Comprehensive outpatient, inpatient, diagnostic, and surgical care under one roof.',
      viewDoctors: 'View Doctors',
    },
    doctors: {
      heading: 'Our Specialist Doctors',
      subheading: 'Filter by department to view doctor timings, consultation fees, and book instantly.',
      allTab: 'All',
      expSuffix: 'Years Exp.',
      feeLabel: 'OPD Fee',
      bookBtn: 'Book Appointment',
      countLabel: 'Doctors',
    },
    certificate: {
      noticeTitle: 'Maharashtra Government Compliance Notice',
      noticeBody:
        'As per Maharashtra Government Rules, our Registration Certificate and Rate Card are published here in Marathi, Hindi and English.',
      heading: 'Registration Certificate',
      subheading: 'Official sample hospital registration published for public transparency.',
      govHeader: 'Government of Maharashtra · Hospital Registry (Sample)',
      stateLine: 'Maharashtra Medical Council / Local Authority',
      certTitle: 'Hospital Registration Certificate',
      hospitalLabel: 'Hospital Name',
      regNoLabel: 'Registration Number',
      validityLabel: 'Validity Date',
      authorityLabel: 'Issuing Authority',
      authorityValue: 'Maharashtra Medical Council / Local Authority',
      addressLabel: 'Address',
      sampleWatermark: 'SAMPLE',
      viewBtn: 'View Certificate',
      closeBtn: 'Close',
      disclaimer: 'This is a sample certificate for demo purpose only.',
      activeStatus: 'Status: Active (Sample Demo)',
    },
    rateCard: {
      heading: 'Official Rate Card',
      subheading:
        'Search any service or filter by category. Service names switch across English, Marathi, and Hindi while prices stay the same.',
      searchPlaceholder: 'Search service (e.g., ECG, ICU, CBC, Injection)...',
      tabs: {
        all: 'All',
        consultation: 'Consultation',
        lab: 'Lab Tests',
        treatment: 'Treatments',
        procedure: 'Procedures',
        rooms: 'Rooms',
      },
      colService: 'Service Name',
      colCategory: 'Category',
      colRate: 'Rate (INR)',
      noResults: 'No matching services found.',
      noteTitle: 'Transparent Billing Note:',
      noteBody: 'Rates are final. No charges above displayed rate. Itemised bill will be provided.',
    },
    packages: {
      heading: 'Health Checkup Packages',
      subheading: 'Preventive screening bundles designed for families, adults, heart care, and diabetes monitoring.',
      includesLabel: 'Tests Included',
      bookBtn: 'Book Package',
      saveTag: 'Save 50%',
    },
    insurance: {
      heading: 'Cashless Insurance Accepted',
      subheading: 'Dedicated TPA desk for smooth pre-authorization and cashless hospitalization support.',
      disclaimer: 'Sample list for demo. Actual insurance list will be updated as per hospital tie-ups.',
    },
    token: {
      heading: 'Live Token Display',
      subheading: 'Track the ongoing OPD token queue and estimated waiting time in real time.',
      nowServing: 'Now Serving Token',
      nextToken: 'Next Token',
      waitingCount: 'Waiting Patients',
      estTime: 'Estimated Wait',
      minutes: 'Minutes',
      patients: 'Patients',
      simulateBtn: 'Simulate Next Patient',
      resetBtn: 'Reset',
      demoNote: 'Demo board: Click to advance the token number and decrease waiting patients.',
      doneMsg: 'All waiting patients have been served!',
    },
    gallery: {
      heading: 'Hospital Gallery',
      subheading: 'Tour our reception, ICU, modular operation theatre, inpatient rooms, lab, and OPD cabins.',
      tabs: {
        all: 'All',
        hospital: 'Hospital',
        rooms: 'Rooms',
        lab: 'Lab',
        doctors: 'Doctors',
      },
      prevBtn: 'Previous',
      nextBtn: 'Next',
      closeBtn: 'Close',
    },
    reviews: {
      heading: 'What Our Patients Say',
      ratingSummary: '4.8 Rating',
      countSummary: '1250+ Patient Reviews (Sample)',
      note: 'Sample reviews for demo purpose.',
    },
    booking: {
      heading: 'Book an Appointment',
      subheading: 'Choose your department and specialist doctor to receive an instant OPD token number.',
      nameLabel: 'Patient Name',
      namePlaceholder: 'e.g., Ramesh Patil',
      mobileLabel: 'Mobile Number',
      mobilePlaceholder: '10-digit mobile number',
      deptLabel: 'Select Department',
      doctorLabel: 'Select Doctor',
      dateLabel: 'Select Date',
      slotLabel: 'Select Time Slot',
      bookedTag: 'Booked',
      reasonLabel: 'Reason / Symptoms / Package',
      reasonPlaceholder: 'Enter symptoms or selected health package...',
      submitBtn: 'Book Appointment',
      errorRequired: 'Please complete patient name, mobile number, date, and an available time slot.',
      errorMobile: 'Please enter a valid 10-digit mobile number.',
      successTitle: 'Appointment Confirmed',
      successSub: 'Please arrive 10 minutes before your selected time slot.',
      tokenLabel: 'Token Number',
      whatsappConfirmBtn: 'Confirm on WhatsApp',
      closeBtn: 'Done',
    },
    whatsappBanner: {
      heading: 'Book on WhatsApp in 30 Seconds',
      subheading: 'Fast appointment guidance and OPD inquiry support — no app download required.',
      btnLabel: 'Chat on WhatsApp',
    },
    contact: {
      heading: 'Contact Us / Visit Us',
      subheading: 'Conveniently located near the Bus Stand with 24x7 emergency access and ambulance parking.',
      addressLabel: 'Hospital Address',
      opdLabel: 'OPD Timing',
      emergencyLabel: 'Emergency Care',
      deptsLabel: 'Key Departments',
      mapTitle: 'Sample Map Preview - Actual Hospital Location Will Be Added Here',
      mapNote: 'Illustrative preview box only. No live map is embedded in this demo.',
      directionsBtn: 'Get Directions',
    },
    admin: {
      title: 'Hospital Admin Panel (Demo)',
      subtitle: 'Edit any fee below to watch the Official Rate Card update immediately across all languages.',
      note: 'Hospital admin can update fees anytime; website rate card updates automatically.',
      saveBtn: 'Save Changes',
      savedToast: 'Rates updated live!',
      resetBtn: 'Reset Defaults',
      closeBtn: 'Close',
      serviceHeader: 'Service',
      rateHeader: 'Fee (₹)',
    },
    footer: {
      quickLinks: 'Quick Links',
      visitTitle: 'Visit & Timings',
      regLabel: 'Registration No',
      disclaimer: 'Sample demo website. All names, doctors, rates, reviews, images and certificate are dummy data.',
      credit: 'Website by Buildby Shri',
      adminDemoBtn: 'Admin Demo',
    },
    mobileBar: {
      call: 'Call Now',
      whatsapp: 'WhatsApp',
      book: 'Book Appointment',
    },
    demoPopup: {
      title: 'Demo Website',
      message: 'Demo Website - Hospital number will be added here.',
      note: 'This is a sample presentation website. No real phone number, WhatsApp link, or location is attached.',
      closeBtn: 'Got it',
    },
  },
  mr: {
    hospitalName: 'आरोग्य मल्टीस्पेशालिटी हॉस्पिटल',
    tagline: 'तुमच्या कुटुंबासाठी विश्वासार्ह आरोग्यसेवा',
    address: 'मेन रोड, बस स्टँड जवळ, महाराष्ट्र - ४३१००१ (नमुना पत्ता)',
    timingShort: 'ओपीडी: सोम–शनि, स. ९–२ व सा. ५–१०',
    timingFull: 'ओपीडी सोम ते शनि: सकाळी ९:०० ते दु. २:०० आणि सायं. ५:०० ते रा. १०:००',
    emergency24x7: '२४x७ आपत्कालीन सेवा उपलब्ध',
    nav: {
      home: 'मुख्यपृष्ठ',
      departments: 'विभाग',
      doctors: 'डॉक्टर्स',
      rateCard: 'दरपत्रक',
      packages: 'पॅकेजेस',
      gallery: 'गॅलरी',
      reviews: 'अभिप्राय',
      contact: 'संपर्क',
      emergencyBtn: '२४x७ आपत्कालीन',
    },
    hero: {
      kicker: 'नोंदणी क्र. MH-HOSPITAL-2026-000123 (नमुना)',
      heading: 'तुमच्या कुटुंबासाठी विश्वासार्ह आणि आधुनिक रुग्णालय सेवा',
      subheading:
        '५०+ बेडचे आधुनिक रुग्णालय, २४x७ आपत्कालीन विभाग, १०+ विशेष विभाग, कॅशलेस विमा सुविधा आणि मराठी, हिंदी व इंग्रजीमध्ये पारदर्शक दरपत्रक.',
      bookBtn: 'अपॉइंटमेंट बुक करा',
      deptBtn: 'सर्व विभाग पहा',
      badges: [
        'शासकीय नोंदणीकृत',
        '३ भाषांमध्ये पारदर्शक दरपत्रक',
        'कॅशलेस विमा उपलब्ध',
      ],
      stats: [
        { value: '50+', label: 'बेड क्षमता' },
        { value: '15+', label: 'तज्ञ डॉक्टर्स' },
        { value: '10+', label: 'विभाग' },
        { value: '25000+', label: 'आनंदी रुग्ण' },
      ],
    },
    departments: {
      heading: 'आमचे विभाग',
      subheading: 'एकाच छताखाली ओपीडी, आयपीडी, तपासण्या व आधुनिक शस्त्रक्रिया सेवा.',
      viewDoctors: 'डॉक्टर्स पहा',
    },
    doctors: {
      heading: 'आमचे तज्ञ डॉक्टर्स',
      subheading: 'विभागानुसार डॉक्टर्सची वेळ, तपासणी शुल्क पहा आणि थेट अपॉइंटमेंट बुक करा.',
      allTab: 'सर्व',
      expSuffix: 'वर्षे अनुभव',
      feeLabel: 'ओपीडी शुल्क',
      bookBtn: 'अपॉइंटमेंट बुक करा',
      countLabel: 'डॉक्टर्स',
    },
    certificate: {
      noticeTitle: 'महाराष्ट्र शासन नियमानुसार सूचना',
      noticeBody:
        'महाराष्ट्र शासनाच्या नियमांनुसार, आमचे नोंदणी प्रमाणपत्र आणि दरपत्रक येथे मराठी, हिंदी आणि इंग्रजी या भाषांमध्ये प्रसिद्ध करण्यात आले आहे.',
      heading: 'नोंदणी प्रमाणपत्र',
      subheading: 'रुग्णांच्या विश्वासासाठी नमुना रुग्णालय नोंदणी प्रमाणपत्र येथे उपलब्ध आहे.',
      govHeader: 'महाराष्ट्र शासन · रुग्णालय नोंदणी प्राधिकरण (नमुना)',
      stateLine: 'महाराष्ट्र वैद्यकीय परिषद / स्थानिक प्राधिकरण',
      certTitle: 'रुग्णालय नोंदणी प्रमाणपत्र',
      hospitalLabel: 'रुग्णालयाचे नाव',
      regNoLabel: 'नोंदणी क्रमांक',
      validityLabel: 'वैधता दिनांक',
      authorityLabel: 'जारी करणारे प्राधिकरण',
      authorityValue: 'महाराष्ट्र मेडिकल कौन्सिल / स्थानिक प्राधिकरण',
      addressLabel: 'पत्ता',
      sampleWatermark: 'SAMPLE',
      viewBtn: 'प्रमाणपत्र पूर्ण पहा',
      closeBtn: 'बंद करा',
      disclaimer: 'हे केवळ डेमोसाठी तयार केलेले नमुना प्रमाणपत्र आहे.',
      activeStatus: 'स्थिती: सक्रिय (नमुना डेमो)',
    },
    rateCard: {
      heading: 'अधिकृत दरपत्रक',
      subheading: 'कोणतीही सेवा शोधा किंवा विभागानुसार फिल्टर करा. भाषा बदलल्यास नावे बदलतात, दर तेच राहतात.',
      searchPlaceholder: 'सेवा शोधा (उदा. ECG, ICU, CBC, इंजेक्शन)...',
      tabs: {
        all: 'सर्व',
        consultation: 'डॉक्टर तपासणी',
        lab: 'लॅब तपासण्या',
        treatment: 'उपचार',
        procedure: 'सुविधा',
        rooms: 'रूम्स व वॉर्ड',
      },
      colService: 'सेवेचे नाव',
      colCategory: 'विभाग',
      colRate: 'दर (₹)',
      noResults: 'तुमच्या शोधानुसार कोणतीही सेवा सापडली नाही.',
      noteTitle: 'महत्वाची सूचना:',
      noteBody: 'दर अंतिम आहेत. दर्शविलेल्या दरापेक्षा जास्त शुल्क आकारले जाणार नाही. सविस्तर बिल दिले जाईल.',
    },
    packages: {
      heading: 'आरोग्य तपासणी पॅकेजेस',
      subheading: 'संपूर्ण कुटुंबासाठी परवडणारी व सर्वसमावेशक आरोग्य तपासणी पॅकेजेस.',
      includesLabel: 'समाविष्ट तपासण्या',
      bookBtn: 'पॅकेज बुक करा',
      saveTag: '५०% बचत',
    },
    insurance: {
      heading: 'कॅशलेस विमा स्वीकारला जातो',
      subheading: 'विमा मंजुरी व कॅशलेस उपचारांसाठी स्वतंत्र टीपीए मदत कक्ष.',
      disclaimer: 'ही केवळ डेमोसाठी नमुना यादी आहे. प्रत्यक्ष रुग्णालयानुसार यादी अपडेट केली जाईल.',
    },
    token: {
      heading: 'थेट टोकन डिस्प्ले',
      subheading: 'ओपीडीमध्ये सुरू असलेला टोकन क्रमांक आणि अंदाजे प्रतीक्षा वेळ पहा.',
      nowServing: 'सध्या सुरू टोकन',
      nextToken: 'पुढील टोकन',
      waitingCount: 'प्रतीक्षेत रुग्ण',
      estTime: 'अंदाजे वेळ',
      minutes: 'मिनिटे',
      patients: 'रुग्ण',
      simulateBtn: 'पुढील रुग्ण बोलवा',
      resetBtn: 'रीसेट',
      demoNote: 'डेमो बोर्ड: क्लिक केल्यावर टोकन वाढेल आणि प्रतीक्षा संख्या कमी होईल.',
      doneMsg: 'सर्व प्रतीक्षेत असलेल्या रुग्णांची तपासणी पूर्ण झाली!',
    },
    gallery: {
      heading: 'रुग्णालय गॅलरी',
      subheading: 'रिसेप्शन, आयसीयू, ऑपरेशन थिएटर, रुग्ण कक्ष, लॅब आणि ओपीडी कक्षांची झलक.',
      tabs: {
        all: 'सर्व',
        hospital: 'रुग्णालय',
        rooms: 'रूम्स',
        lab: 'लॅब',
        doctors: 'डॉक्टर्स',
      },
      prevBtn: 'मागील',
      nextBtn: 'पुढील',
      closeBtn: 'बंद करा',
    },
    reviews: {
      heading: 'आमच्या रुग्णांचे अभिप्राय',
      ratingSummary: '4.8 रेटिंग',
      countSummary: '1250+ रुग्णांचे अभिप्राय (नमुना)',
      note: 'हे केवळ डेमोसाठी नमुना अभिप्राय आहेत.',
    },
    booking: {
      heading: 'अपॉइंटमेंट बुक करा',
      subheading: 'विभाग आणि तज्ञ डॉक्टर निवडा व तात्काळ टोकन क्रमांक मिळवा.',
      nameLabel: 'रुग्णाचे नाव',
      namePlaceholder: 'उदा. रमेश पाटील',
      mobileLabel: 'मोबाईल नंबर',
      mobilePlaceholder: '१० अंकी मोबाईल नंबर',
      deptLabel: 'विभाग निवडा',
      doctorLabel: 'डॉक्टर निवडा',
      dateLabel: 'तारीख निवडा',
      slotLabel: 'वेळ निवडा',
      bookedTag: 'बुक झाले',
      reasonLabel: 'कारण / लक्षणे / पॅकेज',
      reasonPlaceholder: 'लक्षणे किंवा निवडलेले पॅकेज लिहा...',
      submitBtn: 'अपॉइंटमेंट बुक करा',
      errorRequired: 'कृपया रुग्णाचे नाव, मोबाईल, तारीख आणि उपलब्ध वेळ निवडा.',
      errorMobile: 'कृपया वैध १० अंकी मोबाईल नंबर टाका.',
      successTitle: 'अपॉइंटमेंट निश्चित झाली',
      successSub: 'कृपया वेळेच्या १० मिनिटे आधी रुग्णालयात या.',
      tokenLabel: 'टोकन क्रमांक',
      whatsappConfirmBtn: 'व्हॉट्सअ‍ॅपवर कन्फर्म करा',
      closeBtn: 'पूर्ण झाले',
    },
    whatsappBanner: {
      heading: 'फक्त ३० सेकंदात व्हॉट्सअ‍ॅपवर अपॉइंटमेंट बुक करा',
      subheading: 'कोणतेही अ‍ॅप डाउनलोड न करता थेट ओपीडी चौकशी व बुकिंग मार्गदर्शन.',
      btnLabel: 'व्हॉट्सअ‍ॅपवर चॅट करा',
    },
    contact: {
      heading: 'संपर्क / भेट द्या',
      subheading: 'बस स्टँड जवळ सोयीस्कर ठिकाण, २४x७ आपत्कालीन सेवा उपलब्ध.',
      addressLabel: 'रुग्णालयाचा पत्ता',
      opdLabel: 'ओपीडी वेळ',
      emergencyLabel: 'आपत्कालीन सेवा',
      deptsLabel: 'प्रमुख विभाग',
      mapTitle: 'Sample Map Preview - Actual Hospital Location Will Be Added Here',
      mapNote: 'केवळ नमुना नकाशा प्रिव्ह्यू. यात प्रत्यक्ष लोकेशन जोडलेले नाही.',
      directionsBtn: 'दिशा पहा (Get Directions)',
    },
    admin: {
      title: 'हॉस्पिटल अ‍ॅडमिन पॅनेल (डेमो)',
      subtitle: 'येथे कोणताही दर बदला आणि मुख्य दरपत्रकात लगेच अपडेट झालेला पहा.',
      note: 'रुग्णालय प्रशासन केव्हाही दर बदलू शकते; वेबसाइटवर दर आपोआप अपडेट होतात.',
      saveBtn: 'दर सेव्ह करा',
      savedToast: 'दर अपडेट झाले!',
      resetBtn: 'मूळ दर आणा',
      closeBtn: 'बंद करा',
      serviceHeader: 'सेवा',
      rateHeader: 'दर (₹)',
    },
    footer: {
      quickLinks: 'महत्वाच्या लिंक',
      visitTitle: 'पत्ता आणि वेळ',
      regLabel: 'नोंदणी क्रमांक',
      disclaimer: 'ही नमुना (डेमो) वेबसाइट आहे. सर्व नावे, डॉक्टर्स, दर, अभिप्राय, फोटो व प्रमाणपत्र केवळ डेमोसाठी आहेत.',
      credit: 'Website by Buildby Shri',
      adminDemoBtn: 'Admin Demo',
    },
    mobileBar: {
      call: 'कॉल करा',
      whatsapp: 'व्हॉट्सअ‍ॅप',
      book: 'अपॉइंटमेंट',
    },
    demoPopup: {
      title: 'डेमो वेबसाइट',
      message: 'Demo Website - Hospital number will be added here.',
      note: 'ही नमुना सादरीकरण वेबसाइट आहे. यात कोणताही खरा नंबर किंवा लोकेशन जोडलेले नाही.',
      closeBtn: 'ठीक आहे',
    },
  },
  hi: {
    hospitalName: 'आरोग्य मल्टीस्पेशलिटी हॉस्पिटल',
    tagline: 'आपके परिवार के लिए विश्वसनीय स्वास्थ्य सेवा',
    address: 'मेन रोड, बस स्टैंड के पास, महाराष्ट्र - 431001 (नमूना पता)',
    timingShort: 'ओपीडी: सोम–शनि, सु. 9–2 व शा. 5–10',
    timingFull: 'ओपीडी सोम से शनि: सुबह 9:00 से दोपहर 2:00 और शाम 5:00 से रात 10:00',
    emergency24x7: '24x7 आपातकालीन सेवा उपलब्ध',
    nav: {
      home: 'होम',
      departments: 'विभाग',
      doctors: 'डॉक्टर्स',
      rateCard: 'दर सूची',
      packages: 'पैकेज',
      gallery: 'गैलरी',
      reviews: 'समीक्षाएं',
      contact: 'संपर्क',
      emergencyBtn: '24x7 इमरजेंसी',
    },
    hero: {
      kicker: 'पंजीकरण क्र. MH-HOSPITAL-2026-000123 (नमूना)',
      heading: 'आपके परिवार के लिए विश्वसनीय और आधुनिक अस्पताल सेवा',
      subheading:
        '50+ बेड का आधुनिक अस्पताल, 24x7 आपातकालीन विभाग, 10+ विशेषज्ञ विभाग, कैशलेस बीमा सुविधा और अंग्रेजी, मराठी व हिंदी में पारदर्शी दर सूची।',
      bookBtn: 'अपॉइंटमेंट बुक करें',
      deptBtn: 'सभी विभाग देखें',
      badges: [
        'सरकार पंजीकृत',
        '3 भाषाओं में पारदर्शी दर सूची',
        'कैशलेस बीमा उपलब्ध',
      ],
      stats: [
        { value: '50+', label: 'बेड क्षमता' },
        { value: '15+', label: 'विशेषज्ञ डॉक्टर्स' },
        { value: '10+', label: 'विभाग' },
        { value: '25000+', label: 'संतुष्ट रोगी' },
      ],
    },
    departments: {
      heading: 'हमारे विभाग',
      subheading: 'एक ही छत के नीचे ओपीडी, भर्ती, जांच और आधुनिक शल्य चिकित्सा सेवाएं।',
      viewDoctors: 'डॉक्टर्स देखें',
    },
    doctors: {
      heading: 'हमारे विशेषज्ञ डॉक्टर्स',
      subheading: 'विभाग के अनुसार डॉक्टर चुनें, समय व शुल्क देखें और तुरंत बुक करें।',
      allTab: 'सभी',
      expSuffix: 'वर्ष अनुभव',
      feeLabel: 'ओपीडी शुल्क',
      bookBtn: 'अपॉइंटमेंट बुक करें',
      countLabel: 'डॉक्टर्स',
    },
    certificate: {
      noticeTitle: 'महाराष्ट्र सरकार के नियमानुसार सूचना',
      noticeBody:
        'महाराष्ट्र सरकार के नियमों के अनुसार, हमारा पंजीकरण प्रमाणपत्र और दर सूची यहां मराठी, हिंदी और अंग्रेजी में प्रकाशित की गई है।',
      heading: 'पंजीकरण प्रमाणपत्र',
      subheading: 'पारदर्शिता के लिए नमूना अस्पताल पंजीकरण प्रमाणपत्र यहां प्रदर्शित है।',
      govHeader: 'महाराष्ट्र सरकार · अस्पताल पंजीकरण प्राधिकरण (नमूना)',
      stateLine: 'महाराष्ट्र मेडिकल काउंसिल / स्थानीय प्राधिकरण',
      certTitle: 'अस्पताल पंजीकरण प्रमाणपत्र',
      hospitalLabel: 'अस्पताल का नाम',
      regNoLabel: 'पंजीकरण संख्या',
      validityLabel: 'वैधता तिथि',
      authorityLabel: 'जारी करने वाला प्राधिकरण',
      authorityValue: 'महाराष्ट्र मेडिकल काउंसिल / स्थानीय प्राधिकरण',
      addressLabel: 'पता',
      sampleWatermark: 'SAMPLE',
      viewBtn: 'प्रमाणपत्र पूरा देखें',
      closeBtn: 'बंद करें',
      disclaimer: 'यह केवल डेमो उद्देश्य के लिए एक नमूना प्रमाणपत्र है।',
      activeStatus: 'स्थिति: सक्रिय (नमूना डेमो)',
    },
    rateCard: {
      heading: 'आधिकारिक दर सूची',
      subheading: 'किसी भी सेवा को खोजें या विभाग के अनुसार फिल्टर करें। भाषा बदलने पर नाम बदलते हैं, दरें समान रहती हैं।',
      searchPlaceholder: 'सेवा खोजें (जैसे ECG, ICU, CBC, इंजेक्शन)...',
      tabs: {
        all: 'सभी',
        consultation: 'परामर्श',
        lab: 'लैब जांच',
        treatment: 'उपचार',
        procedure: 'सुविधाएं',
        rooms: 'रूम्स व वार्ड',
      },
      colService: 'सेवा का नाम',
      colCategory: 'विभाग',
      colRate: 'दर (₹)',
      noResults: 'आपकी खोज से मेल खाने वाली कोई सेवा नहीं मिली।',
      noteTitle: 'महत्वपूर्ण सूचना:',
      noteBody: 'दरें अंतिम हैं। प्रदर्शित दर से अधिक कोई शुल्क नहीं लिया जाएगा। विस्तृत बिल दिया जाएगा।',
    },
    packages: {
      heading: 'स्वास्थ्य जांच पैकेज',
      subheading: 'परिवार, वयस्कों, हृदय और मधुमेह देखभाल के लिए किफायती जांच पैकेज।',
      includesLabel: 'शामिल जांचें',
      bookBtn: 'पैकेज बुक करें',
      saveTag: '50% बचत',
    },
    insurance: {
      heading: 'कैशलेस बीमा स्वीकार्य',
      subheading: 'सुगम कैशलेस भर्ती और बीमा अनुमोदन के लिए समर्पित टीपीए डेस्क।',
      disclaimer: 'यह केवल डेमो के लिए नमूना सूची है। वास्तविक अस्पताल टाई-अप के अनुसार सूची अपडेट होगी।',
    },
    token: {
      heading: 'लाइव टोकन डिस्प्ले',
      subheading: 'वर्तमान ओपीडी टोकन संख्या और अनुमानित प्रतीक्षा समय देखें।',
      nowServing: 'अभी चालू टोकन',
      nextToken: 'अगला टोकन',
      waitingCount: 'प्रतीक्षारत रोगी',
      estTime: 'अनुमानित समय',
      minutes: 'मिनट',
      patients: 'रोगी',
      simulateBtn: 'अगला रोगी बुलाएं',
      resetBtn: 'रीसेट',
      demoNote: 'डेमो बोर्ड: क्लिक करने पर टोकन बढ़ेगा और प्रतीक्षा संख्या घटेगी।',
      doneMsg: 'सभी प्रतीक्षारत रोगियों की जांच पूरी हो चुकी है!',
    },
    gallery: {
      heading: 'अस्पताल गैलरी',
      subheading: 'रिसेप्शन, आईसीयू, ऑपरेशन थिएटर, वार्ड, लैब और ओपीडी कक्षों की झलक।',
      tabs: {
        all: 'सभी',
        hospital: 'अस्पताल',
        rooms: 'रूम्स',
        lab: 'लैब',
        doctors: 'डॉक्टर्स',
      },
      prevBtn: 'पिछला',
      nextBtn: 'अगला',
      closeBtn: 'बंद करें',
    },
    reviews: {
      heading: 'हमारे रोगियों की राय',
      ratingSummary: '4.8 रेटिंग',
      countSummary: '1250+ रोगी समीक्षाएं (नमूना)',
      note: 'ये केवल डेमो उद्देश्य के लिए नमूना समीक्षाएं हैं।',
    },
    booking: {
      heading: 'अपॉइंटमेंट बुक करें',
      subheading: 'अपना विभाग और विशेषज्ञ डॉक्टर चुनकर तुरंत टोकन नंबर प्राप्त करें।',
      nameLabel: 'रोगी का नाम',
      namePlaceholder: 'जैसे रमेश पाटिल',
      mobileLabel: 'मोबाइल नंबर',
      mobilePlaceholder: '10 अंकों का मोबाइल नंबर',
      deptLabel: 'विभाग चुनें',
      doctorLabel: 'डॉक्टर चुनें',
      dateLabel: 'तिथि चुनें',
      slotLabel: 'समय चुनें',
      bookedTag: 'बुक',
      reasonLabel: 'कारण / लक्षण / पैकेज',
      reasonPlaceholder: 'लक्षण या चयनित पैकेज लिखें...',
      submitBtn: 'अपॉइंटमेंट बुक करें',
      errorRequired: 'कृपया नाम, मोबाइल नंबर, तिथि और उपलब्ध समय चुनें।',
      errorMobile: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
      successTitle: 'अपॉइंटमेंट कन्फर्म हो गई',
      successSub: 'कृपया अपने समय से 10 मिनट पहले अस्पताल पहुंचें।',
      tokenLabel: 'टोकन नंबर',
      whatsappConfirmBtn: 'व्हाट्सएप पर कन्फर्म करें',
      closeBtn: 'पूर्ण',
    },
    whatsappBanner: {
      heading: 'सिर्फ 30 सेकंड में व्हाट्सएप पर बुक करें',
      subheading: 'बिना कोई ऐप डाउनलोड किए तुरंत अपॉइंटमेंट और ओपीडी जानकारी पाएं।',
      btnLabel: 'व्हाट्सएप पर चैट करें',
    },
    contact: {
      heading: 'संपर्क करें / पधारें',
      subheading: 'बस स्टैंड के पास सुविधाजनक स्थान, 24x7 आपातकालीन सेवा उपलब्ध।',
      addressLabel: 'अस्पताल का पता',
      opdLabel: 'ओपीडी समय',
      emergencyLabel: 'आपातकालीन सेवा',
      deptsLabel: 'प्रमुख विभाग',
      mapTitle: 'Sample Map Preview - Actual Hospital Location Will Be Added Here',
      mapNote: 'केवल नमूना मानचित्र पूर्वावलोकन। इसमें वास्तविक लोकेशन शामिल नहीं है।',
      directionsBtn: 'दिशा देखें (Get Directions)',
    },
    admin: {
      title: 'अस्पताल एडमिन पैनल (डेमो)',
      subtitle: 'यहां किसी भी सेवा की दर बदलें और दर सूची में तुरंत बदलाव देखें।',
      note: 'अस्पताल प्रशासन कभी भी शुल्क अपडेट कर सकता है; वेबसाइट अपने आप अपडेट हो जाती है।',
      saveBtn: 'दरें सेव करें',
      savedToast: 'दरें अपडेट हो गईं!',
      resetBtn: 'डिफ़ॉल्ट दरें',
      closeBtn: 'बंद करें',
      serviceHeader: 'सेवा',
      rateHeader: 'दर (₹)',
    },
    footer: {
      quickLinks: 'त्वरित लिंक',
      visitTitle: 'पता और समय',
      regLabel: 'पंजीकरण क्र.',
      disclaimer: 'यह एक नमूना (डेमो) वेबसाइट है। सभी नाम, डॉक्टर, दरें, समीक्षाएं, चित्र और प्रमाणपत्र डमी डेटा हैं।',
      credit: 'Website by Buildby Shri',
      adminDemoBtn: 'Admin Demo',
    },
    mobileBar: {
      call: 'कॉल करें',
      whatsapp: 'व्हाट्सएप',
      book: 'अपॉइंटमेंट',
    },
    demoPopup: {
      title: 'डेमो वेबसाइट',
      message: 'Demo Website - Hospital number will be added here.',
      note: 'यह केवल एक नमूना प्रस्तुति वेबसाइट है। कोई वास्तविक नंबर या लोकेशन नहीं जोड़ा गया है।',
      closeBtn: 'ठीक है',
    },
  },
};
