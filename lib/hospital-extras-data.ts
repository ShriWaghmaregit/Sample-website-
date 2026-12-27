import { Lang } from './hospital-data';

export interface BedCategoryItem {
  id: string;
  label: Record<Lang, string>;
  unitLabel: Record<Lang, string>;
  available: number;
  total: number;
}

export const INITIAL_BED_AVAILABILITY: BedCategoryItem[] = [
  {
    id: 'general-ward',
    label: {
      en: 'General Ward',
      mr: 'जनरल वॉर्ड',
      hi: 'जनरल वार्ड',
    },
    unitLabel: {
      en: 'Beds Available',
      mr: 'बेड उपलब्ध',
      hi: 'बेड उपलब्ध',
    },
    available: 12,
    total: 30,
  },
  {
    id: 'semi-private',
    label: {
      en: 'Semi-Private Rooms',
      mr: 'सेमी-प्रायव्हेट रूम्स',
      hi: 'सेमी-प्राइवेट रूम्स',
    },
    unitLabel: {
      en: 'Rooms Available',
      mr: 'रूम्स उपलब्ध',
      hi: 'कमरे उपलब्ध',
    },
    available: 4,
    total: 10,
  },
  {
    id: 'private',
    label: {
      en: 'Private Rooms',
      mr: 'प्रायव्हेट रूम्स',
      hi: 'प्राइवेट रूम्स',
    },
    unitLabel: {
      en: 'Rooms Available',
      mr: 'रूम्स उपलब्ध',
      hi: 'कमरे उपलब्ध',
    },
    available: 2,
    total: 8,
  },
  {
    id: 'icu',
    label: {
      en: 'ICU Beds',
      mr: 'आयसीयू बेड (ICU)',
      hi: 'आईसीयू बेड (ICU)',
    },
    unitLabel: {
      en: 'Bed Available',
      mr: 'बेड उपलब्ध',
      hi: 'बेड उपलब्ध',
    },
    available: 1,
    total: 6,
  },
];

export interface ExtrasTranslations {
  qrRate: {
    heading: string;
    subheading: string;
    standeeHeader: string;
    scanCaption: string;
    standeeTag: string;
    points: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ];
    downloadBtn: string;
    demoPopupTitle: string;
    demoPopupMessage: string;
    demoPopupNote: string;
    closeBtn: string;
  };
  beds: {
    heading: string;
    subheading: string;
    lastUpdated: string;
    justNow: string;
    outOf: string;
    statusAvailable: string;
    statusLimited: string;
    statusAlmostFull: string;
    simulateBtn: string;
    resetBtn: string;
    note: string;
  };
  googleReview: {
    heading: string;
    subheading: string;
    googleRatingLabel: string;
    ratingCount: string;
    writeReviewBtn: string;
    standeeHeader: string;
    scanCaption: string;
    points: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ];
    popupTitle: string;
    popupMessage: string;
    popupNote: string;
    closeBtn: string;
  };
}

export const EXTRAS_TRANSLATIONS: Record<Lang, ExtrasTranslations> = {
  en: {
    qrRate: {
      heading: 'Scan QR Code - View Rate Card on Your Mobile',
      subheading:
        'Place this digital standee at the reception desk so every patient can verify official hospital charges directly on their phone.',
      standeeHeader: 'OFFICIAL RATE CARD',
      scanCaption: 'Scan Me - मराठी | हिंदी | English',
      standeeTag: 'Reception Desk Table Standee Preview (Demo)',
      points: [
        {
          title: 'Patient scans QR at reception',
          desc: 'Works instantly with any phone camera — zero app install needed.',
        },
        {
          title: 'Rate Card opens directly on mobile in 3 languages',
          desc: 'Visitors switch smoothly between English, Marathi, and Hindi on screen.',
        },
        {
          title: 'No print, no paper, rates always updated',
          desc: 'Whenever admin edits a fee, the exact same QR shows the updated price.',
        },
      ],
      downloadBtn: 'Download QR Standee (Demo)',
      demoPopupTitle: 'Demo Standee',
      demoPopupMessage: 'Demo Website - Printable QR standee PDF will be generated here.',
      demoPopupNote: 'This demo QR links strictly to the #rate-card section of this sample website.',
      closeBtn: 'Got it',
    },
    beds: {
      heading: 'Live Bed Availability',
      subheading:
        'Real-time status across wards, private rooms, and critical care units for quick admission planning.',
      lastUpdated: 'Last Updated',
      justNow: 'Just Now',
      outOf: 'out of',
      statusAvailable: 'Available',
      statusLimited: 'Limited',
      statusAlmostFull: 'Almost Full',
      simulateBtn: 'Simulate Update',
      resetBtn: 'Reset',
      note: 'Sample live board for demo. In real hospital, staff can update beds from admin panel.',
    },
    googleReview: {
      heading: 'Happy With Our Treatment? Give Us 5 Stars',
      subheading:
        'Help other families choose trusted healthcare by sharing your honest hospital experience.',
      googleRatingLabel: 'Google Rating (Sample)',
      ratingCount: '1250+ Reviews (Sample)',
      writeReviewBtn: 'Write Google Review',
      standeeHeader: 'REVIEW US ON GOOGLE',
      scanCaption: 'Scan and Give Review',
      points: [
        {
          title: 'Patient scans QR',
          desc: 'Display the review standee at discharge or pharmacy counters.',
        },
        {
          title: 'Gives 5 star review in 30 seconds',
          desc: 'Simple mobile tap flow boosts genuine patient feedback.',
        },
        {
          title: 'Hospital ranking increases on Google',
          desc: 'Consistent verified reviews build local trust across Maharashtra.',
        },
      ],
      popupTitle: 'Demo Website',
      popupMessage: 'Demo Website - Hospital Google Review link will be added here.',
      popupNote: 'The sample QR code links only to the #reviews section of this demo website.',
      closeBtn: 'Got it',
    },
  },
  mr: {
    qrRate: {
      heading: 'QR कोड स्कॅन करा - मोबाईलवर दरपत्रक पहा',
      subheading:
        'रिसेप्शन टेबलावर हा डिजिटल स्टँडी ठेवा जेणेकरून प्रत्येक रुग्ण अधिकृत दरपत्रक थेट आपल्या मोबाईलवर पाहू शकेल.',
      standeeHeader: 'अधिकृत दरपत्रक',
      scanCaption: 'Scan Me - मराठी | हिंदी | English',
      standeeTag: 'रिसेप्शन टेबल स्टँडी प्रिव्ह्यू (डेमो)',
      points: [
        {
          title: 'रुग्ण रिसेप्शनवर QR स्कॅन करतो',
          desc: 'कोणत्याही मोबाईल कॅमेऱ्याने थेट स्कॅन होते — अ‍ॅपची गरज नाही.',
        },
        {
          title: 'दरपत्रक ३ भाषांमध्ये थेट मोबाईलवर उघडते',
          desc: 'मराठी, हिंदी आणि इंग्रजीमध्ये दरपत्रक एका क्लिकवर पाहता येते.',
        },
        {
          title: 'प्रिंट नाही, कागद नाही, दर नेहमी अपडेटेड',
          desc: 'अ‍ॅडमिनने दर बदलताच या एकाच QR वर नवीन दर आपोआप दिसतात.',
        },
      ],
      downloadBtn: 'QR स्टँडी डाउनलोड करा (डेमो)',
      demoPopupTitle: 'डेमो स्टँडी',
      demoPopupMessage: 'Demo Website - Printable QR standee PDF will be generated here.',
      demoPopupNote: 'हा नमुना QR कोड केवळ या वेबसाइटवरील #rate-card विभागाशी जोडलेला आहे.',
      closeBtn: 'ठीक आहे',
    },
    beds: {
      heading: 'थेट बेड उपलब्धता (Live Beds)',
      subheading:
        'जनरल वॉर्ड, प्रायव्हेट रूम्स आणि आयसीयू बेडची तात्काळ उपलब्धता स्थिती.',
      lastUpdated: 'शेवटचे अपडेट',
      justNow: 'आत्ताच (Just Now)',
      outOf: 'पैकी',
      statusAvailable: 'उपलब्ध',
      statusLimited: 'मर्यादित',
      statusAlmostFull: 'जवळपास पूर्ण',
      simulateBtn: 'अपडेट डेमो पहा',
      resetBtn: 'रीसेट',
      note: 'हे डेमोसाठी नमुना बोर्ड आहे. प्रत्यक्ष रुग्णालयात कर्मचारी अ‍ॅडमिन पॅनेलवरून बेड अपडेट करू शकतात.',
    },
    googleReview: {
      heading: 'आमच्या उपचाराने समाधानी आहात? आम्हाला ५ स्टार द्या',
      subheading:
        'इतर कुटुंबांना विश्वासार्ह रुग्णालय निवडण्यात मदत करण्यासाठी तुमचा अनुभव शेअर करा.',
      googleRatingLabel: 'Google रेटिंग (नमुना)',
      ratingCount: '1250+ अभिप्राय (नमुना)',
      writeReviewBtn: 'Google रिव्ह्यू लिहा',
      standeeHeader: 'GOOGLE वर रिव्ह्यू द्या',
      scanCaption: 'स्कॅन करा आणि रिव्ह्यू द्या',
      points: [
        {
          title: 'रुग्ण QR कोड स्कॅन करतो',
          desc: 'डिस्चार्ज किंवा फार्मसी काउंटरवर हा स्टँडी ठेवता येतो.',
        },
        {
          title: '३० सेकंदात ५ स्टार रिव्ह्यू देतो',
          desc: 'सोप्या मोबाईल प्रक्रियेमुळे खऱ्या अभिप्रायात वाढ होते.',
        },
        {
          title: 'Google वर रुग्णालयाचे रँकिंग वाढते',
          desc: 'जास्त चांगल्या रिव्ह्यूमुळे परिसरात रुग्णालयाचा विश्वास वाढतो.',
        },
      ],
      popupTitle: 'डेमो वेबसाइट',
      popupMessage: 'Demo Website - Hospital Google Review link will be added here.',
      popupNote: 'हा नमुना QR कोड केवळ या वेबसाइटवरील #reviews विभागाशी जोडलेला आहे.',
      closeBtn: 'ठीक आहे',
    },
  },
  hi: {
    qrRate: {
      heading: 'QR कोड स्कैन करें - मोबाइल पर दर सूची देखें',
      subheading:
        'रिसेप्शन डेस्क पर यह डिजिटल स्टैंडी रखें ताकि हर मरीज सीधे अपने फोन पर आधिकारिक दर सूची देख सके।',
      standeeHeader: 'आधिकारिक दर सूची',
      scanCaption: 'Scan Me - मराठी | हिंदी | English',
      standeeTag: 'रिसेप्शन टेबल स्टैंडी प्रीव्यू (डेमो)',
      points: [
        {
          title: 'मरीज रिसेप्शन पर QR स्कैन करता है',
          desc: 'किसी भी फोन कैमरे से तुरंत खुलता है — किसी ऐप की जरूरत नहीं।',
        },
        {
          title: 'दर सूची 3 भाषाओं में मोबाइल पर खुलती है',
          desc: 'मरीज अंग्रेजी, मराठी और हिंदी में तुरंत शुल्क जांच सकते हैं।',
        },
        {
          title: 'कोई प्रिंट नहीं, कोई कागज नहीं, दरें हमेशा अपडेट',
          desc: 'एडमिन द्वारा शुल्क बदलते ही उसी QR पर नई दर दिखती है।',
        },
      ],
      downloadBtn: 'QR स्टैंडी डाउनलोड करें (डेमो)',
      demoPopupTitle: 'डेमो स्टैंडी',
      demoPopupMessage: 'Demo Website - Printable QR standee PDF will be generated here.',
      demoPopupNote: 'यह नमूना QR कोड केवल इस वेबसाइट के #rate-card सेक्शन से जुड़ा है।',
      closeBtn: 'ठीक है',
    },
    beds: {
      heading: 'लाइव बेड उपलब्धता',
      subheading:
        'जनरल वार्ड, प्राइवेट रूम और आईसीयू बेड की तात्कालिक उपलब्धता स्थिति।',
      lastUpdated: 'अंतिम अपडेट',
      justNow: 'अभी (Just Now)',
      outOf: 'में से',
      statusAvailable: 'उपलब्ध',
      statusLimited: 'सीमित',
      statusAlmostFull: 'लगभग पूर्ण',
      simulateBtn: 'अपडेट डेमो देखें',
      resetBtn: 'रीसेट',
      note: 'यह डेमो के लिए नमूना बोर्ड है। असली अस्पताल में स्टाफ एडमिन पैनल से बेड अपडेट कर सकता है।',
    },
    googleReview: {
      heading: 'हमारे उपचार से संतुष्ट हैं? हमें 5 स्टार दें',
      subheading:
        'अन्य परिवारों को विश्वसनीय अस्पताल चुनने में मदद करने के लिए अपना अनुभव साझा करें।',
      googleRatingLabel: 'Google रेटिंग (नमूना)',
      ratingCount: '1250+ समीक्षाएं (नमूना)',
      writeReviewBtn: 'Google रिव्यू लिखें',
      standeeHeader: 'GOOGLE पर रिव्यू दें',
      scanCaption: 'स्कैन करें और रिव्यू दें',
      points: [
        {
          title: 'मरीज QR स्कैन करता है',
          desc: 'डिस्चार्ज या फार्मेसी काउंटर पर आसानी से रखें।',
        },
        {
          title: '30 सेकंड में 5 स्टार रिव्यू देता है',
          desc: 'आसान मोबाइल प्रक्रिया से असली मरीज फीडबैक बढ़ता है।',
        },
        {
          title: 'Google पर अस्पताल की रैंकिंग बढ़ती है',
          desc: 'अधिक अच्छे रिव्यू से शहर में अस्पताल पर भरोसा बढ़ता है।',
        },
      ],
      popupTitle: 'डेमो वेबसाइट',
      popupMessage: 'Demo Website - Hospital Google Review link will be added here.',
      popupNote: 'यह नमूना QR कोड केवल इस वेबसाइट के #reviews सेक्शन से जुड़ा है।',
      closeBtn: 'ठीक है',
    },
  },
};
