export type Lang = 'mr' | 'hi' | 'en';

export type RateCategory = 'all' | 'consultation' | 'lab' | 'treatment' | 'procedure';

export interface RateItem {
  id: string;
  category: Exclude<RateCategory, 'all'>;
  name: Record<Lang, string>;
  rate: number;
  unit?: Record<Lang, string>;
}

export interface DoctorInfo {
  id: string;
  name: Record<Lang, string>;
  degree: string;
  specialization: Record<Lang, string>;
  experience: Record<Lang, string>;
  timing: Record<Lang, string>;
  regCode: string;
  image: string;
  bio: Record<Lang, string>;
}

export interface TimeSlot {
  id: string;
  label: string;
  booked: boolean;
}

export const CLINIC_REG_NO = 'MH-CLINIC-2026-000123';
export const CLINIC_VALIDITY = '31/12/2028';

export const INITIAL_RATES: RateItem[] = [
  // CONSULTATION
  {
    id: 'cons-general',
    category: 'consultation',
    name: {
      en: 'General Consultation',
      mr: 'सामान्य तपासणी',
      hi: 'सामान्य परामर्श',
    },
    rate: 300,
  },
  {
    id: 'cons-followup',
    category: 'consultation',
    name: {
      en: 'Follow-up Consultation (within 7 days)',
      mr: 'फॉलो-अप तपासणी (७ दिवसांच्या आत)',
      hi: 'फॉलो-अप परामर्श (7 दिनों के भीतर)',
    },
    rate: 150,
  },
  {
    id: 'cons-specialist',
    category: 'consultation',
    name: {
      en: 'Specialist Consultation',
      mr: 'तज्ञ डॉक्टर तपासणी',
      hi: 'विशेषज्ञ परामर्श',
    },
    rate: 500,
  },
  {
    id: 'cons-emergency',
    category: 'consultation',
    name: {
      en: 'Emergency Consultation',
      mr: 'आपत्कालीन तपासणी',
      hi: 'आपातकालीन परामर्श',
    },
    rate: 700,
  },
  {
    id: 'cons-home',
    category: 'consultation',
    name: {
      en: 'Home Visit',
      mr: 'घरपोच तपासणी (होम व्हिजिट)',
      hi: 'होम विजिट (घर पर जांच)',
    },
    rate: 800,
  },

  // LAB TESTS
  {
    id: 'lab-cbc',
    category: 'lab',
    name: {
      en: 'CBC (Complete Blood Count)',
      mr: 'सीबीसी (संपूर्ण रक्त तपासणी)',
      hi: 'सीबीसी (संपूर्ण रक्त जांच)',
    },
    rate: 350,
  },
  {
    id: 'lab-bs-fasting',
    category: 'lab',
    name: {
      en: 'Blood Sugar Fasting',
      mr: 'रक्तातील साखर (उपाशी पोटी)',
      hi: 'ब्लड शुगर फास्टिंग (खाली पेट)',
    },
    rate: 120,
  },
  {
    id: 'lab-bs-pp',
    category: 'lab',
    name: {
      en: 'Blood Sugar PP',
      mr: 'रक्तातील साखर (जेवणानंतर)',
      hi: 'ब्लड शुगर पीपी (खाने के बाद)',
    },
    rate: 120,
  },
  {
    id: 'lab-hba1c',
    category: 'lab',
    name: {
      en: 'HbA1c',
      mr: 'एचबीए१सी (३ महिन्यांची सरासरी साखर)',
      hi: 'एचबीए1सी (3 महीने की औसत शुगर)',
    },
    rate: 550,
  },
  {
    id: 'lab-lipid',
    category: 'lab',
    name: {
      en: 'Lipid Profile',
      mr: 'लिपिड प्रोफाइल (कोलेस्ट्रॉल तपासणी)',
      hi: 'लिपिड प्रोफाइल (कोलेस्ट्रॉल जांच)',
    },
    rate: 700,
  },
  {
    id: 'lab-thyroid',
    category: 'lab',
    name: {
      en: 'Thyroid Profile (T3 T4 TSH)',
      mr: 'थायरॉईड प्रोफाइल (T3 T4 TSH)',
      hi: 'थायरॉइड प्रोफाइल (T3 T4 TSH)',
    },
    rate: 600,
  },
  {
    id: 'lab-urine',
    category: 'lab',
    name: {
      en: 'Urine Routine',
      mr: 'लघवीची नियमित तपासणी',
      hi: 'यूरिन रूटीन (पेशाब जांच)',
    },
    rate: 200,
  },
  {
    id: 'lab-ecg',
    category: 'lab',
    name: {
      en: 'ECG',
      mr: 'ईसीजी (हृदयाची तपासणी)',
      hi: 'ईसीजी (हृदय जांच)',
    },
    rate: 400,
  },

  // TREATMENTS
  {
    id: 'treat-iv',
    category: 'treatment',
    name: {
      en: 'IV Saline / IV Fluids',
      mr: 'सलाईन लावणे (IV फ्लुइड्स)',
      hi: 'आईवी सलाइन / आईवी फ्लूइड्स',
    },
    rate: 600,
  },
  {
    id: 'treat-injection',
    category: 'treatment',
    name: {
      en: 'Injection (IM/IV)',
      mr: 'इंजेक्शन (IM/IV)',
      hi: 'इंजेक्शन (IM/IV)',
    },
    rate: 150,
  },
  {
    id: 'treat-nebulisation',
    category: 'treatment',
    name: {
      en: 'Nebulisation',
      mr: 'नेब्युलायझेशन (वाफ देणे)',
      hi: 'नेब्युलाइजेशन (भाप देना)',
    },
    rate: 250,
  },
  {
    id: 'treat-dressing-small',
    category: 'treatment',
    name: {
      en: 'Dressing Small',
      mr: 'लहान ड्रेसिंग (मलमपट्टी)',
      hi: 'छोटी ड्रेसिंग (मरहम-पट्टी)',
    },
    rate: 200,
  },
  {
    id: 'treat-dressing-large',
    category: 'treatment',
    name: {
      en: 'Dressing Large',
      mr: 'मोठी ड्रेसिंग (मलमपट्टी)',
      hi: 'बड़ी ड्रेसिंग (मरहम-पट्टी)',
    },
    rate: 400,
  },
  {
    id: 'treat-stitching',
    category: 'treatment',
    name: {
      en: 'Stitching (per stitch)',
      mr: 'टाके घालणे (प्रति टाका)',
      hi: 'टांके लगाना (प्रति टांका)',
    },
    rate: 300,
  },

  // PROCEDURES / FACILITIES
  {
    id: 'proc-general-ward',
    category: 'procedure',
    name: {
      en: 'General Ward Bed (per day)',
      mr: 'जनरल वॉर्ड बेड (प्रति दिन)',
      hi: 'जनरल वार्ड बेड (प्रति दिन)',
    },
    rate: 1000,
  },
  {
    id: 'proc-semi-private',
    category: 'procedure',
    name: {
      en: 'Semi-Private Room (per day)',
      mr: 'सेमी-प्रायव्हेट रूम (प्रति दिन)',
      hi: 'सेमी-प्राइवेट रूम (प्रति दिन)',
    },
    rate: 2000,
  },
  {
    id: 'proc-private-room',
    category: 'procedure',
    name: {
      en: 'Private Room (per day)',
      mr: 'प्रायव्हेट रूम (प्रति दिन)',
      hi: 'प्राइवेट रूम (प्रति दिन)',
    },
    rate: 3500,
  },
  {
    id: 'proc-oxygen',
    category: 'procedure',
    name: {
      en: 'Oxygen (per hour)',
      mr: 'ऑक्सिजन सेवा (प्रति तास)',
      hi: 'ऑक्सीजन सेवा (प्रति घंटा)',
    },
    rate: 200,
  },
  {
    id: 'proc-ambulance',
    category: 'procedure',
    name: {
      en: 'Ambulance (within city)',
      mr: 'रुग्णवाहिका (शहरांतर्गत)',
      hi: 'एम्बुलेंस सेवा (शहर के भीतर)',
    },
    rate: 800,
  },
];

export const DOCTORS: DoctorInfo[] = [
  {
    id: 'dr-rahul',
    name: {
      en: 'Dr. Rahul Deshmukh',
      mr: 'डॉ. राहुल देशमुख',
      hi: 'डॉ. राहुल देशमुख',
    },
    degree: 'MBBS, MD (Medicine)',
    specialization: {
      en: 'General Physician',
      mr: 'जनरल फिजिशियन (सर्वसाधारण रोग तज्ञ)',
      hi: 'जनरल फिजिशियन (सामान्य रोग विशेषज्ञ)',
    },
    experience: {
      en: '12 Years Experience',
      mr: '१२ वर्षांचा अनुभव',
      hi: '12 वर्षों का अनुभव',
    },
    timing: {
      en: 'Mon–Sat: 9 AM–2 PM & 5 PM–10 PM',
      mr: 'सोम–शनि: स. ९ ते दु. २ व सा. ५ ते रा. १०',
      hi: 'सोम–शनि: सु. 9–दो. 2 व शा. 5–रा. 10',
    },
    regCode: 'MMC-DEMO-44102',
    image: '/images/doctor-rahul.jpg',
    bio: {
      en: 'Specializes in fever, diabetes, hypertension, thyroid care, respiratory infections, and preventive adult health checkups.',
      mr: 'ताप, मधुमेह, रक्तदाब, थायरॉईड, श्वसनाचे विकार व प्रौढांसाठी नियमित आरोग्य तपासणीमध्ये विशेष अनुभव.',
      hi: 'बुखार, मधुमेह, रक्तचाप, थायरॉइड, श्वसन संक्रमण एवं नियमित स्वास्थ्य जांच में विशेष अनुभव।',
    },
  },
  {
    id: 'dr-sneha',
    name: {
      en: 'Dr. Sneha Patil',
      mr: 'डॉ. स्नेहा पाटील',
      hi: 'डॉ. स्नेहा पाटिल',
    },
    degree: 'BAMS',
    specialization: {
      en: 'Family Physician',
      mr: 'फॅमिली फिजिशियन (कौटुंबिक डॉक्टर)',
      hi: 'फैमिली फिजिशियन (पारिवारिक चिकित्सक)',
    },
    experience: {
      en: '8 Years Experience',
      mr: '८ वर्षांचा अनुभव',
      hi: '8 वर्षों का अनुभव',
    },
    timing: {
      en: 'Mon–Sat: 9:30 AM–2 PM & 5 PM–9 PM',
      mr: 'सोम–शनि: स. ९:३० ते दु. २ व सा. ५ ते रा. ९',
      hi: 'सोम–शनि: सु. 9:30–दो. 2 व शा. 5–रा. 9',
    },
    regCode: 'MCIM-DEMO-29845',
    image: '/images/doctor-sneha.jpg',
    bio: {
      en: 'Dedicated to family medicine, women and child wellness, lifestyle guidance, seasonal illnesses, and holistic follow-up care.',
      mr: 'संपूर्ण कुटुंबाचे आरोग्य, महिला व बाल काळजी, जीवनशैली मार्गदर्शन आणि हंगामी आजारांवरील उपचारात तत्पर.',
      hi: 'संपूर्ण परिवार के स्वास्थ्य, महिला एवं बाल देखभाल, जीवनशैली मार्गदर्शन और मौसमी बीमारियों के उपचार में समर्पित।',
    },
  },
];

export const TIME_SLOTS: TimeSlot[] = [
  { id: '09:00', label: '9:00 AM', booked: false },
  { id: '09:30', label: '9:30 AM', booked: true },
  { id: '10:00', label: '10:00 AM', booked: false },
  { id: '11:00', label: '11:00 AM', booked: true },
  { id: '17:00', label: '5:00 PM', booked: false },
  { id: '18:00', label: '6:00 PM', booked: false },
  { id: '19:00', label: '7:00 PM', booked: true },
  { id: '20:00', label: '8:00 PM', booked: false },
];

export interface TranslationPack {
  clinicName: string;
  tagline: string;
  timingShort: string;
  timingFull: string;
  address: string;
  nav: {
    home: string;
    doctors: string;
    rateCard: string;
    registration: string;
    bookAppointment: string;
    bookNow: string;
  };
  hero: {
    kicker: string;
    heading: string;
    subheading: string;
    bookBtn: string;
    rateBtn: string;
    badges: [string, string, string];
    cardCaption: string;
  };
  notice: {
    title: string;
    body: string;
  };
  certificate: {
    heading: string;
    subheading: string;
    govHeader: string;
    stateLine: string;
    certTitle: string;
    clinicLabel: string;
    doctorsLabel: string;
    regNoLabel: string;
    validityLabel: string;
    authorityLabel: string;
    authorityValue: string;
    sampleWatermark: string;
    viewBtn: string;
    closeBtn: string;
    disclaimer: string;
    addressLabel: string;
    issuedLabel: string;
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
    labCaption: string;
    updatedTag: string;
  };
  doctors: {
    heading: string;
    subheading: string;
    bookBtn: string;
    timingLabel: string;
    expLabel: string;
    regLabel: string;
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
    queueEmptyMsg: string;
  };
  booking: {
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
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
    defaultMessage: string;
  };
  footer: {
    quickLinks: string;
    contactTitle: string;
    timingTitle: string;
    regLabel: string;
    disclaimer: string;
    credit: string;
    adminDemoBtn: string;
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
  mobileBar: {
    call: string;
    whatsapp: string;
    book: string;
  };
  demoPopup: {
    title: string;
    callMessage: string;
    whatsappMessage: string;
    note: string;
    closeBtn: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationPack> = {
  mr: {
    clinicName: 'आरोग्य मल्टीस्पेशालिटी क्लिनिक',
    tagline: 'तुमच्या कुटुंबासाठी विश्वासार्ह आरोग्यसेवा',
    timingShort: 'सोम–शनि: स. ९–२ आणि सा. ५–१० | रवि बंद',
    timingFull: 'सोमवार ते शनिवार: सकाळी ९:०० ते दुपारी २:०० आणि सायंकाळी ५:०० ते रात्री १०:०० (रविवार बंद)',
    address: 'दुकान क्र. १२, मेन रोड, बस स्टँड जवळ, महाराष्ट्र - ४३१००१',
    nav: {
      home: 'मुख्यपृष्ठ',
      doctors: 'डॉक्टर्स',
      rateCard: 'दरपत्रक',
      registration: 'नोंदणी प्रमाणपत्र',
      bookAppointment: 'अपॉइंटमेंट',
      bookNow: 'बुक करा',
    },
    hero: {
      kicker: 'नोंदणी क्र. MH-CLINIC-2026-000123 (नमुना)',
      heading: 'तुमच्या कुटुंबासाठी विश्वासार्ह आणि पारदर्शक आरोग्यसेवा',
      subheading:
        'तज्ञ डॉक्टरांचा सल्ला, अचूक पॅथॉलॉजी तपासण्या, निश्चित दरपत्रक आणि व्हॉट्सअ‍ॅपवरून काही सेकंदात अपॉइंटमेंट बुक करण्याची सुविधा.',
      bookBtn: 'अपॉइंटमेंट बुक करा',
      rateBtn: 'दरपत्रक पहा',
      badges: ['शासकीय नोंदणीकृत क्लिनिक', 'पारदर्शक निश्चित दर', 'व्हॉट्सअ‍ॅप बुकिंग'],
      cardCaption: 'आधुनिक तपासणी कक्ष व अनुभवी डॉक्टरांचे वैयक्तिक मार्गदर्शन',
    },
    notice: {
      title: 'शासकीय नियमानुसार सूचना',
      body: 'महाराष्ट्र शासनाच्या नियमांनुसार, आमचे नोंदणी प्रमाणपत्र आणि अधिकृत दरपत्रक येथे मराठी, हिंदी आणि इंग्रजी या तिन्ही भाषांमध्ये प्रसिद्ध करण्यात आले आहे.',
    },
    certificate: {
      heading: 'क्लिनिक नोंदणी प्रमाणपत्र',
      subheading: 'पारदर्शकतेसाठी आमच्या शासकीय नोंदणीचे नमुना प्रमाणपत्र येथे उपलब्ध आहे.',
      govHeader: 'महाराष्ट्र शासन · वैद्यकीय सेवा प्राधिकरण (नमुना)',
      stateLine: 'महाराष्ट्र वैद्यकीय परिषद / स्थानिक प्राधिकरण',
      certTitle: 'वैद्यकीय आस्थापना नोंदणी प्रमाणपत्र',
      clinicLabel: 'क्लिनिकचे नाव',
      doctorsLabel: 'नोंदणीकृत डॉक्टर्स',
      regNoLabel: 'नोंदणी क्रमांक',
      validityLabel: 'वैधता दिनांक',
      authorityLabel: 'जारी करणारे प्राधिकरण',
      authorityValue: 'महाराष्ट्र मेडिकल कौन्सिल / स्थानिक प्राधिकरण',
      sampleWatermark: 'SAMPLE',
      viewBtn: 'प्रमाणपत्र पूर्ण पहा',
      closeBtn: 'बंद करा',
      disclaimer: 'टीप: हे केवळ डेमो (नमुना) साठी तयार केलेले बनावट प्रमाणपत्र आहे.',
      addressLabel: 'पत्ता',
      issuedLabel: 'नोंदणी स्थिती: सक्रिय (नमुना)',
    },
    rateCard: {
      heading: 'अधिकृत दरपत्रक',
      subheading: 'सर्व तपासण्या व उपचारांचे पारदर्शक आणि अंतिम दर. भाषा बदलल्यास नावे बदलतात, दर तेच राहतात.',
      searchPlaceholder: 'सेवा किंवा तपासणी शोधा (उदा. CBC, तपासणी, ECG)...',
      tabs: {
        all: 'सर्व सेवा',
        consultation: 'डॉक्टर तपासणी',
        lab: 'लॅब तपासण्या',
        treatment: 'उपचार',
        procedure: 'सुविधा / बेड',
      },
      colService: 'सेवेचे नाव',
      colCategory: 'विभाग',
      colRate: 'निश्चित दर',
      noResults: 'तुमच्या शोधानुसार कोणतीही सेवा आढळली नाही.',
      noteTitle: 'महत्वाची सूचना:',
      noteBody: 'वरील दर अंतिम आहेत. दर्शविलेल्या दरापेक्षा जास्त शुल्क आकारले जाणार नाही. प्रत्येक रुग्णास सविस्तर बिल (Itemised Bill) दिले जाईल.',
      labCaption: 'इन-हाऊस डायग्नोस्टिक लॅब — स्वच्छ व अचूक नमुना तपासणी',
      updatedTag: 'दर अद्ययावत केले',
    },
    doctors: {
      heading: 'आमचे अनुभवी डॉक्टर्स',
      subheading: 'आपल्या आणि आपल्या कुटुंबाच्या आरोग्याची काळजी घेणारे तज्ञ वैद्यकीय पथक.',
      bookBtn: 'अपॉइंटमेंट घ्या',
      timingLabel: 'वेळ',
      expLabel: 'अनुभव',
      regLabel: 'नोंदणी',
    },
    token: {
      heading: 'थेट टोकन स्थिती (Live Queue)',
      subheading: 'क्लिनिकमध्ये येण्यापूर्वी सध्याचा टोकन क्रमांक आणि अंदाजे प्रतीक्षा वेळ पहा.',
      nowServing: 'सध्या सुरू टोकन',
      nextToken: 'पुढील टोकन',
      waitingCount: 'प्रतीक्षेत असलेले रुग्ण',
      estTime: 'अंदाजे प्रतीक्षा वेळ',
      minutes: 'मिनिटे',
      patients: 'रुग्ण',
      simulateBtn: 'पुढील रुग्ण बोलवा (डेमो)',
      resetBtn: 'रीसेट',
      demoNote: 'डेमो बोर्ड: क्लिक केल्यावर टोकन क्रमांक +१ ने वाढेल आणि प्रतीक्षा वेळ आपोआप अपडेट होईल.',
      queueEmptyMsg: 'सर्व प्रतीक्षेत असलेल्या रुग्णांची तपासणी पूर्ण झाली!',
    },
    booking: {
      heading: 'अपॉइंटमेंट बुक करा',
      subheading: 'खालील माहिती भरा आणि तात्काळ तुमचा टोकन क्रमांक मिळवा.',
      nameLabel: 'रुग्णाचे पूर्ण नाव',
      namePlaceholder: 'उदा. अमित कुलकर्णी',
      mobileLabel: 'मोबाईल क्रमांक',
      mobilePlaceholder: '१० अंकी मोबाईल नंबर',
      doctorLabel: 'डॉक्टर निवडा',
      dateLabel: 'तारीख निवडा',
      slotLabel: 'वेळेचा स्लॉट निवडा',
      bookedTag: 'बुक झाले',
      reasonLabel: 'आजाराचे कारण / लक्षणे',
      reasonPlaceholder: 'उदा. ताप, खोकला, नियमित तपासणी...',
      submitBtn: 'अपॉइंटमेंट निश्चित करा',
      errorRequired: 'कृपया रुग्णाचे नाव, मोबाईल, तारीख आणि वेळेचा स्लॉट भरा.',
      errorMobile: 'कृपया वैध १० अंकी मोबाईल क्रमांक टाका.',
      successTitle: 'तुमची अपॉइंटमेंट यशस्वीरीत्या बुक झाली!',
      successSub: 'कृपया वेळेच्या १० मिनिटे आधी क्लिनिकमध्ये उपस्थित राहा.',
      tokenLabel: 'तुमचा टोकन क्रमांक',
      whatsappConfirmBtn: 'व्हॉट्सअ‍ॅपवर कन्फर्म करा',
      closeBtn: 'पूर्ण झाले',
    },
    whatsappBanner: {
      heading: 'फक्त ३० सेकंदात व्हॉट्सअ‍ॅपवर अपॉइंटमेंट बुक करा, कोणत्याही अ‍ॅपची गरज नाही',
      subheading: 'थेट क्लिनिक रिसेप्शनशी संवाद साधा, डॉक्टर उपलब्धता विचारा किंवा तपासणीचा वेळ निश्चित करा.',
      btnLabel: 'व्हॉट्सअ‍ॅपवर चॅट करा',
      defaultMessage: 'Hello, I want to book an appointment.',
    },
    footer: {
      quickLinks: 'महत्वाच्या लिंक',
      contactTitle: 'संपर्क आणि पत्ता',
      timingTitle: 'क्लिनिकची वेळ',
      regLabel: 'नोंदणी क्रमांक',
      disclaimer: 'ही एक नमुना (डेमो) वेबसाइट आहे. यातील सर्व नावे, दर आणि प्रमाणपत्र केवळ डेमोसाठी आहेत.',
      credit: 'Website by Buildby Shri',
      adminDemoBtn: 'Admin Demo',
    },
    admin: {
      title: 'डॉक्टर अ‍ॅडमिन पॅनेल (डेमो)',
      subtitle: 'येथे कोणत्याही सेवेचा दर बदला आणि तो मुख्य दरपत्रकात लगेच अपडेट झालेला पहा.',
      note: 'डॉक्टर केव्हाही शुल्क बदलू शकतात, वेबसाइटवरील दरपत्रक आपोआप अपडेट होते.',
      saveBtn: 'दर सेव्ह करा',
      savedToast: 'दर यशस्वीरीत्या अपडेट झाले आहेत!',
      resetBtn: 'मूळ दर आणा',
      closeBtn: 'बंद करा',
      serviceHeader: 'सेवा',
      rateHeader: 'दर (₹)',
    },
    mobileBar: {
      call: 'कॉल करा',
      whatsapp: 'व्हॉट्सअ‍ॅप',
      book: 'अपॉइंटमेंट',
    },
    demoPopup: {
      title: 'डेमो वेबसाइट',
      callMessage: 'डेमो वेबसाइट - क्लिनिकचा फोन नंबर येथे जोडला जाईल.',
      whatsappMessage: 'डेमो वेबसाइट - क्लिनिकचा व्हॉट्सअ‍ॅप नंबर येथे जोडला जाईल.',
      note: 'प्रत्यक्ष वापरासाठी हा बटण थेट क्लिनिकच्या अधिकृत नंबरशी जोडला जातो.',
      closeBtn: 'ठीक आहे',
    },
  },
  hi: {
    clinicName: 'आरोग्य मल्टीस्पेशलिटी क्लिनिक',
    tagline: 'आपके परिवार के लिए विश्वसनीय स्वास्थ्य सेवा',
    timingShort: 'सोम–शनि: सु. 9–2 और शा. 5–10 | रवि बंद',
    timingFull: 'सोमवार से शनिवार: सुबह 9:00 से दोपहर 2:00 और शाम 5:00 से रात 10:00 (रविवार बंद)',
    address: 'दुकान क्र. 12, मेन रोड, बस स्टैंड के पास, महाराष्ट्र - 431001',
    nav: {
      home: 'होम',
      doctors: 'डॉक्टर्स',
      rateCard: 'दर सूची',
      registration: 'पंजीकरण',
      bookAppointment: 'अपॉइंटमेंट',
      bookNow: 'बुक करें',
    },
    hero: {
      kicker: 'पंजीकरण क्र. MH-CLINIC-2026-000123 (नमूना)',
      heading: 'आपके परिवार के लिए विश्वसनीय और पारदर्शी स्वास्थ्य सेवा',
      subheading:
        'अनुभवी डॉक्टरों से परामर्श, सटीक पैथोलॉजी जांच, निश्चित दर सूची और व्हाट्सएप से कुछ ही सेकंड में अपॉइंटमेंट बुकिंग।',
      bookBtn: 'अपॉइंटमेंट बुक करें',
      rateBtn: 'दर सूची देखें',
      badges: ['सरकार पंजीकृत क्लिनिक', 'पारदर्शी निश्चित दरें', 'व्हाट्सएप बुकिंग'],
      cardCaption: 'आधुनिक परामर्श कक्ष और अनुभवी चिकित्सकों द्वारा व्यक्तिगत देखभाल',
    },
    notice: {
      title: 'सरकारी नियमानुसार सूचना',
      body: 'महाराष्ट्र सरकार के नियमों के अनुसार, हमारा पंजीकरण प्रमाणपत्र और आधिकारिक दर सूची यहां मराठी, हिंदी और अंग्रेजी में प्रकाशित की गई है।',
    },
    certificate: {
      heading: 'क्लिनिक पंजीकरण प्रमाणपत्र',
      subheading: 'पारदर्शिता के लिए हमारे सरकारी पंजीकरण का नमूना प्रमाणपत्र यहां उपलब्ध है।',
      govHeader: 'महाराष्ट्र सरकार · चिकित्सा सेवा प्राधिकरण (नमूना)',
      stateLine: 'महाराष्ट्र मेडिकल काउंसिल / स्थानीय प्राधिकरण',
      certTitle: 'चिकित्सा प्रतिष्ठान पंजीकरण प्रमाणपत्र',
      clinicLabel: 'क्लिनिक का नाम',
      doctorsLabel: 'पंजीकृत चिकित्सक',
      regNoLabel: 'पंजीकरण संख्या',
      validityLabel: 'वैधता तिथि',
      authorityLabel: 'जारी करने वाला प्राधिकरण',
      authorityValue: 'महाराष्ट्र मेडिकल काउंसिल / स्थानीय प्राधिकरण',
      sampleWatermark: 'SAMPLE',
      viewBtn: 'प्रमाणपत्र पूरा देखें',
      closeBtn: 'बंद करें',
      disclaimer: 'नोट: यह केवल डेमो के लिए बनाया गया नमूना (डमी) प्रमाणपत्र है।',
      addressLabel: 'पता',
      issuedLabel: 'पंजीकरण स्थिति: सक्रिय (नमूना)',
    },
    rateCard: {
      heading: 'आधिकारिक दर सूची',
      subheading: 'सभी जांच और उपचार के पारदर्शी एवं अंतिम दर। भाषा बदलने पर नाम बदलते हैं, दरें वही रहती हैं।',
      searchPlaceholder: 'सेवा या जांच खोजें (जैसे CBC, परामर्श, ECG)...',
      tabs: {
        all: 'सभी सेवाएं',
        consultation: 'परामर्श',
        lab: 'लैब जांच',
        treatment: 'उपचार',
        procedure: 'सुविधाएं / बेड',
      },
      colService: 'सेवा का नाम',
      colCategory: 'विभाग',
      colRate: 'निश्चित दर',
      noResults: 'आपकी खोज से मेल खाने वाली कोई सेवा नहीं मिली।',
      noteTitle: 'महत्वपूर्ण सूचना:',
      noteBody: 'उपर्युक्त दरें अंतिम हैं। प्रदर्शित दर से अधिक कोई शुल्क नहीं लिया जाएगा। प्रत्येक रोगी को विस्तृत बिल (Itemised Bill) प्रदान किया जाएगा।',
      labCaption: 'इन-हाउस डायग्नोस्टिक लैब — स्वच्छ और सटीक जांच सुविधा',
      updatedTag: 'दरें अपडेट की गईं',
    },
    doctors: {
      heading: 'हमारे अनुभवी डॉक्टर्स',
      subheading: 'आपके और आपके परिवार के स्वास्थ्य के लिए समर्पित चिकित्सकीय टीम।',
      bookBtn: 'अपॉइंटमेंट बुक करें',
      timingLabel: 'समय',
      expLabel: 'अनुभव',
      regLabel: 'पंजीकरण',
    },
    token: {
      heading: 'लाइव टोकन स्थिति',
      subheading: 'क्लिनिक आने से पहले वर्तमान टोकन नंबर और अनुमानित प्रतीक्षा समय देखें।',
      nowServing: 'अभी चालू टोकन',
      nextToken: 'अगला टोकन',
      waitingCount: 'प्रतीक्षारत रोगी',
      estTime: 'अनुमानित प्रतीक्षा समय',
      minutes: 'मिनट',
      patients: 'रोगी',
      simulateBtn: 'अगला रोगी बुलाएं (डेमो)',
      resetBtn: 'रीसेट',
      demoNote: 'डेमो बोर्ड: क्लिक करने पर टोकन नंबर +1 बढ़ेगा और प्रतीक्षा समय अपने आप अपडेट होगा।',
      queueEmptyMsg: 'सभी प्रतीक्षारत रोगियों की जांच पूरी हो चुकी है!',
    },
    booking: {
      heading: 'अपॉइंटमेंट बुक करें',
      subheading: 'नीचे विवरण भरें और तुरंत अपना टोकन नंबर प्राप्त करें।',
      nameLabel: 'रोगी का पूरा नाम',
      namePlaceholder: 'जैसे अमित कुलकर्णी',
      mobileLabel: 'मोबाइल नंबर',
      mobilePlaceholder: '10 अंकों का मोबाइल नंबर',
      doctorLabel: 'डॉक्टर चुनें',
      dateLabel: 'तिथि चुनें',
      slotLabel: 'समय स्लॉट चुनें',
      bookedTag: 'बुक हो गया',
      reasonLabel: 'कारण / लक्षण',
      reasonPlaceholder: 'जैसे बुखार, खांसी, सामान्य जांच...',
      submitBtn: 'अपॉइंटमेंट कन्फर्म करें',
      errorRequired: 'कृपया नाम, मोबाइल नंबर, तिथि और समय स्लॉट चुनें।',
      errorMobile: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
      successTitle: 'आपकी अपॉइंटमेंट सफलतापूर्वक बुक हो गई!',
      successSub: 'कृपया अपने समय से 10 मिनट पहले क्लिनिक पहुंचें।',
      tokenLabel: 'आपका टोकन नंबर',
      whatsappConfirmBtn: 'व्हाट्सएप पर कन्फर्म करें',
      closeBtn: 'ठीक है',
    },
    whatsappBanner: {
      heading: 'सिर्फ 30 सेकंड में व्हाट्सएप पर बुक करें, किसी ऐप की जरूरत नहीं',
      subheading: 'सीधे क्लिनिक रिसेप्शन से बात करें, डॉक्टर की उपलब्धता जानें या समय बुक करें।',
      btnLabel: 'व्हाट्सएप पर चैट करें',
      defaultMessage: 'Hello, I want to book an appointment.',
    },
    footer: {
      quickLinks: 'त्वरित लिंक',
      contactTitle: 'संपर्क एवं पता',
      timingTitle: 'क्लिनिक का समय',
      regLabel: 'पंजीकरण क्र.',
      disclaimer: 'यह एक नमूना (डेमो) वेबसाइट है। इसमें दिए गए सभी नाम, दरें और प्रमाणपत्र केवल डेमो उद्देश्य के लिए हैं।',
      credit: 'Website by Buildby Shri',
      adminDemoBtn: 'Admin Demo',
    },
    admin: {
      title: 'डॉक्टर एडमिन पैनल (डेमो)',
      subtitle: 'यहां किसी भी सेवा की दर बदलें और वेबसाइट की दर सूची में तुरंत बदलाव देखें।',
      note: 'डॉक्टर कभी भी फीस अपडेट कर सकते हैं, वेबसाइट अपने आप अपडेट हो जाती है।',
      saveBtn: 'दरें सेव करें',
      savedToast: 'दरें सफलतापूर्वक अपडेट हो गई हैं!',
      resetBtn: 'डिफ़ॉल्ट दरें',
      closeBtn: 'बंद करें',
      serviceHeader: 'सेवा',
      rateHeader: 'दर (₹)',
    },
    mobileBar: {
      call: 'कॉल करें',
      whatsapp: 'व्हाट्सएप',
      book: 'बुक करें',
    },
    demoPopup: {
      title: 'डेमो वेबसाइट',
      callMessage: 'डेमो वेबसाइट - क्लिनिक का नंबर यहां जोड़ा जाएगा।',
      whatsappMessage: 'डेमो वेबसाइट - क्लिनिक का व्हाट्सएप नंबर यहां जोड़ा जाएगा।',
      note: 'असली उपयोग के समय यह बटन सीधे क्लिनिक के आधिकारिक नंबर से जुड़ेगा।',
      closeBtn: 'ठीक है',
    },
  },
  en: {
    clinicName: 'Aarogya Multispeciality Clinic',
    tagline: 'Trusted Care For Your Family',
    timingShort: 'Mon–Sat: 9 AM–2 PM & 5 PM–10 PM | Sun Closed',
    timingFull: 'Mon to Sat: 9:00 AM to 2:00 PM and 5:00 PM to 10:00 PM (Sunday Closed)',
    address: 'Shop No. 12, Main Road, Near Bus Stand, Maharashtra - 431001',
    nav: {
      home: 'Home',
      doctors: 'Doctors',
      rateCard: 'Rate Card',
      registration: 'Registration',
      bookAppointment: 'Book Appointment',
      bookNow: 'Book Now',
    },
    hero: {
      kicker: 'Reg. No: MH-CLINIC-2026-000123 (Sample)',
      heading: 'Trusted Care For Your Family, With Complete Transparency',
      subheading:
        'Experienced physicians, in-house diagnostic testing, published official rates, and fast WhatsApp appointment booking — all in one place.',
      bookBtn: 'Book Appointment',
      rateBtn: 'View Rate Card',
      badges: ['Govt. Registered Clinic', 'Transparent Rates', 'WhatsApp Booking'],
      cardCaption: 'Modern consultation suites with attentive family medical care',
    },
    notice: {
      title: 'Government Compliance Notice',
      body: 'As per Maharashtra Government Rules, our Registration Certificate and Rate Card are published here in Marathi, Hindi and English.',
    },
    certificate: {
      heading: 'Clinic Registration Certificate',
      subheading: 'Published publicly for patient trust and Maharashtra regulatory compliance.',
      govHeader: 'Government of Maharashtra · Medical Establishment Registry (Sample)',
      stateLine: 'Maharashtra Medical Council / Local Authority',
      certTitle: 'Certificate of Clinic Registration',
      clinicLabel: 'Clinic Name',
      doctorsLabel: 'Registered Doctors',
      regNoLabel: 'Registration Number',
      validityLabel: 'Validity Date',
      authorityLabel: 'Issuing Authority',
      authorityValue: 'Maharashtra Medical Council / Local Authority',
      sampleWatermark: 'SAMPLE',
      viewBtn: 'View Certificate',
      closeBtn: 'Close',
      disclaimer: 'This is a sample certificate for demo purpose only.',
      addressLabel: 'Address',
      issuedLabel: 'Status: Active (Sample Demo)',
    },
    rateCard: {
      heading: 'Official Rate Card',
      subheading: 'Fixed, transparent fees for consultations, diagnostics, treatments, and facilities. Rates remain identical across all languages.',
      searchPlaceholder: 'Search any service or test (e.g., CBC, ECG, Injection)...',
      tabs: {
        all: 'All',
        consultation: 'Consultation',
        lab: 'Lab Tests',
        treatment: 'Treatments',
        procedure: 'Procedures',
      },
      colService: 'Service Name',
      colCategory: 'Category',
      colRate: 'Rate (INR)',
      noResults: 'No services matched your search query.',
      noteTitle: 'Important Note:',
      noteBody: 'Rates are final. No charges above the displayed rate will be taken. Itemised bill will be provided.',
      labCaption: 'In-house diagnostic lab for accurate, timely blood & ECG testing',
      updatedTag: 'Rates updated',
    },
    doctors: {
      heading: 'Our Experienced Doctors',
      subheading: 'Qualified medical practitioners committed to clear diagnosis and compassionate family care.',
      bookBtn: 'Book Appointment',
      timingLabel: 'Timing',
      expLabel: 'Experience',
      regLabel: 'Reg. No',
    },
    token: {
      heading: 'Live Token Status',
      subheading: 'Check the current queue and estimated waiting time before you step into the clinic.',
      nowServing: 'Now Serving Token',
      nextToken: 'Next Token',
      waitingCount: 'Total Waiting Patients',
      estTime: 'Estimated Waiting Time',
      minutes: 'Minutes',
      patients: 'Patients',
      simulateBtn: 'Simulate Next Patient',
      resetBtn: 'Reset Demo',
      demoNote: 'Interactive demo board: Click to advance the queue token and recalculate wait time automatically.',
      queueEmptyMsg: 'All waiting patients have been called!',
    },
    booking: {
      heading: 'Book an Appointment',
      subheading: 'Fill in your details below to receive an instant queue token number.',
      nameLabel: 'Patient Name',
      namePlaceholder: 'e.g., Amit Kulkarni',
      mobileLabel: 'Mobile Number',
      mobilePlaceholder: '10-digit mobile number',
      doctorLabel: 'Select Doctor',
      dateLabel: 'Select Date',
      slotLabel: 'Select Time Slot',
      bookedTag: 'Booked',
      reasonLabel: 'Reason / Symptoms',
      reasonPlaceholder: 'e.g., Fever, routine checkup, BP review...',
      submitBtn: 'Confirm Appointment',
      errorRequired: 'Please enter patient name, mobile number, date, and choose an available time slot.',
      errorMobile: 'Please enter a valid 10-digit mobile number.',
      successTitle: 'Appointment Booked Successfully',
      successSub: 'Please arrive 10 minutes before your scheduled slot.',
      tokenLabel: 'Generated Token Number',
      whatsappConfirmBtn: 'Confirm on WhatsApp',
      closeBtn: 'Done',
    },
    whatsappBanner: {
      heading: 'Book on WhatsApp in 30 Seconds, No App Needed',
      subheading: 'Message our reception directly to check doctor availability, confirm timings, or book your visit.',
      btnLabel: 'Chat on WhatsApp',
      defaultMessage: 'Hello, I want to book an appointment.',
    },
    footer: {
      quickLinks: 'Quick Links',
      contactTitle: 'Contact & Address',
      timingTitle: 'Clinic Timings',
      regLabel: 'Registration No',
      disclaimer: 'This is a sample demo website. All names, rates and certificate are dummy data.',
      credit: 'Website by Buildby Shri',
      adminDemoBtn: 'Admin Demo',
    },
    admin: {
      title: 'Doctor Admin Panel (Demo)',
      subtitle: 'Edit any service rate below to see the public Rate Card update instantaneously.',
      note: 'Doctor can update fees anytime, website updates automatically.',
      saveBtn: 'Save Changes',
      savedToast: 'Rates updated live on the website!',
      resetBtn: 'Reset Defaults',
      closeBtn: 'Close',
      serviceHeader: 'Service',
      rateHeader: 'Fee (₹)',
    },
    mobileBar: {
      call: 'Call Now',
      whatsapp: 'WhatsApp',
      book: 'Book Appointment',
    },
    demoPopup: {
      title: 'Demo Website',
      callMessage: 'Demo Website - Clinic number will be added here.',
      whatsappMessage: 'Demo Website - Clinic WhatsApp number will be added here.',
      note: 'In the live clinic website, this button connects directly to the clinic phone or WhatsApp.',
      closeBtn: 'Got it',
    },
  },
};
