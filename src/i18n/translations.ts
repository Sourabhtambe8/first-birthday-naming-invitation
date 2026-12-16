export type Language = 'mr' | 'en';

export interface TranslationDictionary {
  meta: {
    pageTitle: string;
  };
  curtain: {
    greeting: string;
    loading: string;
  };
  header: {
    greeting: string;
    navAriaLabel: string;
    navItems: {
      hero: string;
      story: string;
      invitation: string;
      details: string;
      family: string;
    };
    shareLabel: string;
    shareAriaLabel: string;
    musicLabel: string;
    musicPlayAria: string;
    musicPauseAria: string;
    whatsappShareFooter: string;
  };
  hero: {
    greeting: string;
    buddhaName: string;
    buddhaAlt: string;
    ambedkarName: string;
    ambedkarAlt: string;
    babyAlt: string;
    poeticIntro: string;
    eventTitle: string;
    eventSubtitle: string;
    previewLine: string;
    cta: string;
  };
  story: {
    eyebrow: string;
    heading: string;
    photo1Alt: string;
    photo1Title: string;
    photo1Subtitle: string;
    photo2Alt: string;
    photo2Title: string;
    photo2Subtitle: string;
    cardScript: string;
    poeticLines: string[];
    paragraph: string;
  };
  showcase: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    description: string;
    portraitAlt: string;
    portraitAria: string;
    zoomLabel: string;
    companionAlt: string;
    companionTitle: string;
    companionSubtitle: string;
    celebrationsEyebrow: string;
    celebrationsHeading: string;
    celebrations: {
      id: 'birthday' | 'naming';
      title: string;
      subtitle: string;
      tagline: string;
      description: string;
    }[];
    lightboxCloseAria: string;
    lightboxPrevAria: string;
    lightboxNextAria: string;
    kineticEyebrow: string;
    kineticHeading: string;
    kineticHint: string;
    galleryCaptions: Record<
      string,
      {
        alt: string;
        badge: string;
        caption: string;
        subcaption: string;
      }
    >;
  };
  invitation: {
    eyebrow: string;
    heading: string;
    hintOpen: string;
    hintClosed: string;
    envelopeAria: string;
    sealText: string;
    envelopeGreeting: string;
    envelopePrompt: string;
    cardGreeting: string;
    cardTitle: string;
    verse: string;
    dateText: string;
    dateSubtext: string;
    timeText: string;
    timeSubtext: string;
    venueLabel: string;
    venueLines: [string, string];
    venueSubtext: string;
    viewOriginalBtn: string;
    closeEnvelopeBtn: string;
    originalModalAlt: string;
    originalModalCloseAria: string;
  };
  details: {
    eyebrow: string;
    heading: string;
    countdownTitle: string;
    countdownReached: string;
    countdownUnits: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    calendarMonth: string;
    calendarDayBadge: string;
    weekdays: string[];
    dateHeading: string;
    dateSubheading: string;
    watchTitle: string;
    watchPill: string;
    timeHeading: string;
    timeSubheading: string;
    venueEyebrow: string;
    venueLines: [string, string];
    venueSubheading: string;
    mapsBtn: string;
    googleCalBtn: string;
    icsBtn: string;
    icsSummary: string;
    icsDescription: string;
    icsLocation: string;
  };
  family: {
    spiritualGreeting: string;
    spiritualSubtitle: string;
    buddhaCaption: string;
    ambedkarCaption: string;
    bhanteBadge: string;
    bhanteName: string;
    bhanteSubtext: string;
    stupaAlt: string;
    familyEyebrow: string;
    familyHeading: string;
    familySubtitle: string;
    parentsTitle: string;
    parents: [string, string];
    grandparentsTitle: string;
    grandparentsLeft: [string, string];
    grandparentsRight: [string, string];
    littleInviterLabel: string;
    littleInviterName: string;
    contactsTitle: string;
    contactsSubtitle: string;
    callBtn: string;
    whatsappBtn: string;
    whatsappReplyText: string;
  };
  closing: {
    portraitAlt: string;
    line1: string;
    line2: string;
    poeticLine: string;
    ctaDefault: string;
    ctaConfirmed: string;
    shareBtn: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    confirmedWhatsappBtn: string;
    whatsappRsvpMessage: string;
    footerTop: string;
    footerBottom: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  mr: {
    meta: {
      pageTitle: '॥ जय भीम ॥ प्रथम वाढदिवस व नामकरण सोहळा — आमंत्रण',
    },
    curtain: {
      greeting: '॥ जय भीम ॥',
      loading: 'सोहळ्याची कथा उघडत आहे...',
    },
    header: {
      greeting: '॥ जय भीम ॥',
      navAriaLabel: 'विभाग नेव्हिगेशन',
      navItems: {
        hero: 'प्रारंभ',
        story: 'प्रवास',
        invitation: 'निमंत्रण',
        details: 'स्थळ व वेळ',
        family: 'परिवार',
      },
      shareLabel: 'शेअर करा',
      shareAriaLabel: 'WhatsApp वर आमंत्रण शेअर करा',
      musicLabel: 'संगीत',
      musicPlayAria: 'पार्श्वसंगीत सुरू करा',
      musicPauseAria: 'पार्श्वसंगीत थांबवा',
      whatsappShareFooter: 'आमंत्रण पहा:',
    },
    hero: {
      greeting: '॥ जय भीम ॥',
      buddhaName: 'तथागत भगवान बुद्ध',
      buddhaAlt: 'भगवान गौतम बुद्ध',
      ambedkarName: 'डॉ. बाबासाहेब आंबेडकर',
      ambedkarAlt: 'डॉ. बाबासाहेब आंबेडकर',
      babyAlt: 'आमची लाडकी चिमुकली',
      poeticIntro: 'प्रत्येक चिमुकल्या ताऱ्याची एक सुंदर कथा असते…',
      eventTitle: 'प्रथम वाढदिवस व नामकरण सोहळा',
      eventSubtitle: 'First Birthday Celebration & Naming Ceremony',
      previewLine: 'मंगळवार, २२ डिसेंबर २०२६ • सायंकाळी ६ ते १० • डोंबिवली (पश्चिम)',
      cta: 'आमंत्रण पहा',
    },
    story: {
      eyebrow: 'अध्याय १ • तिचे पहिले वर्ष',
      heading: 'एक सुंदर वर्ष, असंख्य गोड आठवणी आणि आनंदाचे अनमोल क्षण...',
      photo1Alt: 'दहाव्या महिन्याच्या केकसोबत चिमुकली',
      photo1Title: 'दहाव्या महिन्याचा गोड उत्सव',
      photo1Subtitle: 'दहाव्या महिन्याचा गोड टप्पा',
      photo2Alt: 'गोड हसणारी चिमुकली',
      photo2Title: 'आनंदाचा पहिला प्रवास',
      photo2Subtitle: 'निरागस हास्य आणि इवली पावलं',
      cardScript: 'आयुष्यभराच्या प्रेमाची ठेव',
      poeticLines: [
        'एक सुंदर वर्ष,',
        'असंख्य गोड आठवणी,',
        'तिचं पहिलं हसू आणि पहिली पावलं,',
        'आणि आनंदाचे अनमोल क्षण...',
      ],
      paragraph:
        'चिमुकल्या पावलांची चाहूल, निरागस हास्याची जादू आणि घरातील प्रत्येकाच्या डोळ्यांत चमकणारा अभिमान — हा संपूर्ण प्रवास आज पहिल्या वाढदिवसाच्या मंगल सोहळ्यात फुलून आला आहे.',
    },
    showcase: {
      eyebrow: 'आमचा लाडका प्रकाश',
      heading: 'आमची लाडकी चिमुकली',
      subtitle: 'प्रेम, हास्य आणि आनंदाचे ३६५ दिवस.',
      description:
        'तिच्या प्रत्येक छोट्या पावलात आणि खळखळून हसण्यात आमचं संपूर्ण जग सामावलेलं आहे. पाहा तिच्या पहिल्या वर्षातील काही अनमोल क्षण — क्लिक करून मोठे फोटो पहा.',
      portraitAlt: 'आमची लाडकी चिमुकली — छायाचित्र',
      portraitAria: 'चिमुकलीचे छायाचित्र मोठे पहा',
      zoomLabel: 'झूम पहा',
      companionAlt: 'समुद्रकिनाऱ्यावरची गोड चिमुकली',
      companionTitle: 'सोन्यासारख्या आठवणींची झलक',
      companionSubtitle: 'कोणत्याही फोटोवर क्लिक करून पूर्ण स्क्रीन गॅलरी पहा',
      celebrationsEyebrow: 'दोन मंगल सोहळे',
      celebrationsHeading: 'दोन मंगल सोहळ्यांचा संगम',
      celebrations: [
        {
          id: 'birthday',
          title: 'प्रथम वाढदिवस',
          subtitle: 'आनंदाचे पहिले वर्ष',
          tagline: 'चिमुकल्या नवलकथांचे पहिले वर्ष',
          description:
            'निरागस हास्याने आणि गोड खोड्यांनी भरलेले पहिले वर्ष साजरे करण्याचा मंगल दिवस.',
        },
        {
          id: 'naming',
          title: 'नामकरण सोहळा',
          subtitle: 'सुंदर नाव, नवा प्रारंभ',
          tagline: 'स्नेह आणि आशीर्वादाने मंगल सुरुवात',
          description:
            'बुद्ध वंदना आणि वडीलधाऱ्यांच्या आशीर्वादाने चिमुकलीच्या आयुष्यातील नव्या पर्वाची सुरुवात.',
        },
      ],
      lightboxCloseAria: 'बंद करा',
      lightboxPrevAria: 'मागील फोटो',
      lightboxNextAria: 'पुढील फोटो',
      kineticEyebrow: '३डी कायनेटिक कॅरोसेल • महिना २ ते ११',
      kineticHeading: 'दरमहा वाढदिवसाच्या आठवणी',
      kineticHint: 'स्वाईप करा, ड्रॅग करा किंवा खालील महिन्यावर क्लिक करा',
      galleryCaptions: {
        'month-02': {
          alt: 'दुसरा महिना — तथागत बुद्ध आणि धम्माच्या सानिध्यात चिमुकली',
          badge: 'महिना २',
          caption: 'निळ्या पाकळ्यांमध्ये दुसऱ्या महिन्याचा मंगल क्षण',
          subcaption: 'आंबेडकरी संस्कार व निरागस कुतूहल',
        },
        'month-03': {
          alt: 'तिसरा महिना — पिवळ्या फ्रॉक आणि सूर्यफुलासोबत चिमुकली',
          badge: 'महिना ३',
          caption: 'सूर्यफुलासारखं तेज आणि तिसरा महिना',
          subcaption: 'सोनेरी बालपणाचा गोड बहर',
        },
        'month-04': {
          alt: 'चौथा महिना — गुलाबी बोगनवेलिया फुलांमध्ये हसणारी चिमुकली',
          badge: 'महिना ४',
          caption: 'बहरलेल्या फुलांसोबत चौथ्या महिन्याचा आनंद',
          subcaption: 'निरागस हास्याची बहरलेली पहाट',
        },
        'month-05': {
          alt: 'पाचवा महिना — सोनेरी आंब्यांच्या सोबतीने पाचवा महिना',
          badge: 'महिना ५',
          caption: 'गोड आंब्यांसारखा मधुर पाचवा महिना',
          subcaption: 'उन्हाळी गोडी आणि इवलेसे ताऱ्यांचे हास्य',
        },
        'month-06': {
          alt: 'सहावा महिना — लॅव्हेंडर फ्रॉकमध्ये आनंदी चिमुकली',
          badge: 'महिना ६',
          caption: 'अर्ध्या वर्षाचा आनंद सोहळा — सहावा महिना',
          subcaption: 'सहाव्या महिन्याचा जांभळा परी लूक',
        },
        'month-07': {
          alt: 'सातवा महिना — छोट्या शेफच्या टोपीत चिमुकली',
          badge: 'महिना ७',
          caption: 'आमची लाडकी छोटी शेफ — सातवा महिना',
          subcaption: 'चिमुकल्या शेफची गोड गम्मत',
        },
        'month-08': {
          alt: 'आठवा महिना — पांढऱ्या लोकरीच्या फ्रॉकमध्ये हसरी चिमुकली',
          badge: 'महिना ८',
          caption: 'गोड हास्य आणि लाडकी आठवण — आठवा महिना',
          subcaption: 'राजकुमारीचा गमतीशीर शृंगार',
        },
        'month-09': {
          alt: 'नववा महिना — केक आणि निळ्या ड्रेसमधील चिमुकली',
          badge: 'महिना ९',
          caption: 'कुतूहलाने भरलेले डोळे — नववा महिना',
          subcaption: 'निळ्या ड्रेसमध्ये नववा टप्पा',
        },
        'month-10': {
          alt: 'दहावा महिना — केकसमोर टाळ्या वाजवणारी चिमुकली',
          badge: 'महिना १०',
          caption: 'आनंदाने टाळ्यांचा गजर — दहावा महिना',
          subcaption: 'दहाव्या महिन्याचा केक उत्सव',
        },
        'month-11': {
          alt: 'अकरावा महिना — टिक्कू गुलाबी गाऊनमध्ये पहिल्या वाढदिवसाच्या उंबरठ्यावर',
          badge: 'महिना ११',
          caption: 'टिक्कूचा अकरावा महिना — आता प्रतीक्षा पहिल्या वाढदिवसाची',
          subcaption: 'पुढचा टप्पा — पहिला वाढदिवस',
        },
        'closeup-hat': {
          alt: 'चिमुकलीचे लाडके हास्य आणि फुलांची टोपी',
          badge: 'विशेष क्षण',
          caption: 'निरागस नजर आणि मोत्याची माळ',
          subcaption: 'प्रेम, हास्य आणि आश्चर्याचे ३६५ दिवस',
        },
        'beach-sunset': {
          alt: 'सूर्यास्ताच्या सोबतीने पहिल्या वाढदिवसाची झलक',
          badge: 'सुवर्ण संध्या',
          caption: 'सूर्यास्ताच्या सोनेरी किरणात',
          subcaption: 'सूर्यास्ताच्या सुंदर आठवणी',
        },
      },
    },
    invitation: {
      eyebrow: 'स्नेहनिमंत्रण',
      heading: 'स्नेहपूर्ण आमंत्रण पत्रिका',
      hintOpen: 'आपली स्नेहपूर्ण उपस्थिती आमच्या आनंदात भर घालेल.',
      hintClosed: 'आमंत्रण पत्रिका पाहण्यासाठी शुभ्र कमळ मोहरेवर क्लिक करा.',
      envelopeAria: 'निमंत्रण लिफाफा उघडा',
      sealText: 'उघडा',
      envelopeGreeting: '॥ जय भीम ॥',
      envelopePrompt: 'निमंत्रण पाहण्यासाठी क्लिक करा',
      cardGreeting: '॥ जय भीम ॥',
      cardTitle: 'प्रथम वाढदिवस व नामकरण सोहळा',
      verse:
        'प्रथम वाढदिवसानिमित्त व नामकरण सोहळ्यानिमित्त आपण सहकुटुंब उपस्थित राहून तिला आशीर्वाद द्यावेत, ही नम्र विनंती.',
      dateText: 'दिनांक: मंगळवार, २२ डिसेंबर २०२६',
      dateSubtext: 'Tuesday, 22 December 2026',
      timeText: 'वेळ: सायंकाळी ६ ते १०',
      timeSubtext: '6:00 PM – 10:00 PM IST',
      venueLabel: 'स्थळ:',
      venueLines: ['नित्यानंद हॉल,', 'गुप्ते रोड, डोंबिवली (पश्चिम)'],
      venueSubtext: 'Nityanand Hall, Gupte Road, Dombivli (West)',
      viewOriginalBtn: 'मूळ निमंत्रण पत्रिका पहा',
      closeEnvelopeBtn: 'लिफाफा बंद करा',
      originalModalAlt: 'मूळ निमंत्रण पत्रिका',
      originalModalCloseAria: 'बंद करा',
    },
    details: {
      eyebrow: 'अविस्मरणीय दिवस',
      heading: 'मंगल सोहळ्याची वेळ आणि ठिकाण',
      countdownTitle: 'सोहळ्याची आतुरता',
      countdownReached: 'आजचा मंगल सोहळा! आपल्या स्वागतासाठी आम्ही सज्ज आहोत.',
      countdownUnits: {
        days: 'दिवस',
        hours: 'तास',
        minutes: 'मिनिटे',
        seconds: 'सेकंद',
      },
      calendarMonth: 'डिसेंबर २०२६',
      calendarDayBadge: 'मंगळवार',
      weekdays: ['र', 'सो', 'मं', 'बु', 'गु', 'शु', 'श'],
      dateHeading: 'दिनांक: मंगळवार, २२ डिसेंबर २०२६',
      dateSubheading: 'मंगळवार, २२ डिसेंबर २०२६',
      watchTitle: 'संध्याकाळचा सोहळा',
      watchPill: 'स्नेहभोजन व आनंद सोहळा',
      timeHeading: 'वेळ: सायंकाळी ६ ते १०',
      timeSubheading: 'सायंकाळी ६:०० ते रात्री १०:००',
      venueEyebrow: 'स्थळ व दिशा',
      venueLines: ['नित्यानंद हॉल,', 'गुप्ते रोड, डोंबिवली (पश्चिम)'],
      venueSubheading: 'डोंबिवली पश्चिम',
      mapsBtn: 'Google Maps दिशा पहा',
      googleCalBtn: 'Google Cal',
      icsBtn: 'सेव्ह (.ics)',
      icsSummary: 'प्रथम वाढदिवस व नामकरण सोहळा',
      icsDescription:
        'प्रथम वाढदिवसानिमित्त व नामकरण सोहळ्यानिमित्त आपण सहकुटुंब उपस्थित राहून तिला आशीर्वाद द्यावेत, ही नम्र विनंती.',
      icsLocation: 'नित्यानंद हॉल, गुप्ते रोड, डोंबिवली (पश्चिम)',
    },
    family: {
      spiritualGreeting: '॥ जय भीम ॥',
      spiritualSubtitle: 'शांती, करुणा आणि त्रिरत्नांच्या मंगल आशीर्वादाने',
      buddhaCaption: 'तथागत भगवान गौतम बुद्ध',
      ambedkarCaption: 'डॉ. बाबासाहेब आंबेडकर',
      bhanteBadge: 'भंते',
      bhanteName: 'Rev. K. Lokananda Thero',
      bhanteSubtext: 'पावन सानिध्य व मंगल आशीर्वाद',
      stupaAlt: 'बौद्ध स्तूप व बोधिवृक्ष',
      familyEyebrow: 'आमचा परिवार, आमचा आनंद',
      familyHeading: 'स्नेही परिवार व निमंत्रक',
      familySubtitle: 'आपली उपस्थिती आमच्या चिमुकलीचा खास दिवस अधिक सुंदर करेल.',
      parentsTitle: 'आई-वडील',
      parents: ['सुरज स्वप्नील जाधव', 'सोनाली सुरज जाधव'],
      grandparentsTitle: 'आजी-आजोबा',
      grandparentsLeft: ['स्वप्नील पांडुरंग जाधव', 'स्वप्नाली स्वप्नील जाधव'],
      grandparentsRight: ['संदीप भगुराम तांबे', 'स्वाती संदीप तांबे'],
      littleInviterLabel: 'चिमुकली निमंत्रक:',
      littleInviterName: 'शिवन्या मिलिंद चौगुले',
      contactsTitle: 'संपर्क:',
      contactsSubtitle: 'कोणत्याही मदतीसाठी किंवा मार्गदर्शनासाठी संपर्क साधा',
      callBtn: 'कॉल करा',
      whatsappBtn: 'WhatsApp',
      whatsappReplyText: '॥ जय भीम ॥ प्रथम वाढदिवस व नामकरण सोहळ्याच्या आमंत्रणाबद्दल धन्यवाद!',
    },
    closing: {
      portraitAlt: 'सूर्यास्ताच्या प्रकाशात आनंदी चिमुकली',
      line1: 'आपली उपस्थिती आमच्या आनंदात भर घालेल.',
      line2: 'आपल्या आशीर्वादाची अपेक्षा!',
      poeticLine: 'इवलेसे हात, मोठी स्वप्ने — आपल्यासोबत आनंद साजरा करण्यास आम्ही उत्सुक आहोत!',
      ctaDefault: 'आम्ही नक्की येणार!',
      ctaConfirmed: 'धन्यवाद! आपली वाट पाहत आहोत',
      shareBtn: 'WhatsApp वर शेअर करा',
      confirmedTitle: 'आपल्या स्नेहाबद्दल मनःपूर्वक आभार!',
      confirmedSubtitle: 'हवं असल्यास आपण थेट WhatsApp द्वारे कुटुंबाला उपस्थिती कळवू शकता:',
      confirmedWhatsappBtn: 'WhatsApp वर कळवा',
      whatsappRsvpMessage:
        '॥ जय भीम ॥ आम्ही मंगळवार, २२ डिसेंबर २०२६ रोजी होणाऱ्या प्रथम वाढदिवस व नामकरण सोहळ्यास नक्की उपस्थित राहणार आहोत! चिमुकलीला मनापासून आशीर्वाद!',
      footerTop: '॥ जय भीम ॥ • प्रथम वाढदिवस व नामकरण सोहळा',
      footerBottom: 'मंगळवार, २२ डिसेंबर २०२६ | नित्यानंद हॉल, गुप्ते रोड, डोंबिवली (पश्चिम)',
    },
  },
  en: {
    meta: {
      pageTitle: '|| Jai Bhim || First Birthday & Naming Ceremony — Invitation',
    },
    curtain: {
      greeting: '|| Jai Bhim ||',
      loading: 'Opening Celebration Story...',
    },
    header: {
      greeting: '|| Jai Bhim ||',
      navAriaLabel: 'Scene navigation',
      navItems: {
        hero: 'Home',
        story: 'Story',
        invitation: 'Invitation',
        details: 'Venue & Time',
        family: 'Family',
      },
      shareLabel: 'Share',
      shareAriaLabel: 'Share invitation on WhatsApp',
      musicLabel: 'Music',
      musicPlayAria: 'Play background music',
      musicPauseAria: 'Pause background music',
      whatsappShareFooter: 'View Invitation:',
    },
    hero: {
      greeting: '|| Jai Bhim ||',
      buddhaName: 'Lord Gautama Buddha',
      buddhaAlt: 'Lord Gautama Buddha',
      ambedkarName: 'Dr. Babasaheb Ambedkar',
      ambedkarAlt: 'Dr. Babasaheb Ambedkar',
      babyAlt: 'Our Little Princess',
      poeticIntro: 'Every little star has a beautiful story…',
      eventTitle: 'First Birthday & Naming Ceremony',
      eventSubtitle: 'Celebrating One Magical Year & a Blessed New Name',
      previewLine: 'Tuesday, 22 December 2026 • 6:00 PM – 10:00 PM • Dombivli (West)',
      cta: 'View Invitation',
    },
    story: {
      eyebrow: 'Chapter I • Her First Year',
      heading: 'One beautiful year, countless sweet memories, and priceless moments of joy...',
      photo1Alt: 'Baby girl celebrating her tenth-month milestone with cake',
      photo1Title: 'Sweet Ten-Month Milestone',
      photo1Subtitle: 'A joyful cake celebration',
      photo2Alt: 'Smiling baby girl on a soft white bed',
      photo2Title: 'Pure Smiles & Little Footsteps',
      photo2Subtitle: 'Every moment filled with wonder',
      cardScript: 'A Lifetime of Love',
      poeticLines: [
        'One beautiful year,',
        'Countless sweet memories,',
        'Her first bright smile and tiny footsteps,',
        'And priceless moments of joy...',
      ],
      paragraph:
        'The pitter-patter of tiny feet, the magic of her innocent smile, and the pride shining in everyone’s eyes — this entire journey blossoms today into her First Birthday and Naming Ceremony.',
    },
    showcase: {
      eyebrow: 'Our Little Sunshine',
      heading: 'Our Little Princess',
      subtitle: '365 days of love, laughter & happiness.',
      description:
        'Our entire world lives in her tiny steps and joyful laughter. Explore precious memories from her very first year — tap any photograph to view full screen.',
      portraitAlt: 'Portrait of our little princess',
      portraitAria: 'View portrait in full screen',
      zoomLabel: 'Zoom',
      companionAlt: 'Sweet baby girl portrait at the serene seaside',
      companionTitle: 'Glimpses of Golden Memories',
      companionSubtitle: 'Tap any photo to open the full-screen gallery',
      celebrationsEyebrow: 'Two Sacred Milestones',
      celebrationsHeading: 'Two Special Celebrations',
      celebrations: [
        {
          id: 'birthday',
          title: 'First Birthday',
          subtitle: 'One Year of Happiness',
          tagline: 'One Year of Little Wonders',
          description:
            'A joyful milestone celebrating a full year filled with innocent smiles, warmth, and sweet giggles.',
        },
        {
          id: 'naming',
          title: 'Naming Ceremony',
          subtitle: 'A Beautiful Name, A New Beginning',
          tagline: 'Blessed with Grace & Love',
          description:
            'Beginning a bright new chapter in her life under Buddha Vandana and the loving blessings of elders.',
        },
      ],
      lightboxCloseAria: 'Close',
      lightboxPrevAria: 'Previous photo',
      lightboxNextAria: 'Next photo',
      kineticEyebrow: '3D Kinetic Carousel • Months 2 to 11',
      kineticHeading: 'Monthly Birthday Carousel',
      kineticHint: 'Swipe, drag, or click any month pill to glide through all milestones',
      galleryCaptions: {
        'month-02': {
          alt: 'Month 2 milestone beside Buddha statue and Dhamma book',
          badge: 'Month 02',
          caption: 'Two months blessed with peace and blue petals',
          subcaption: 'Blessings of Dhamma & innocent wonder',
        },
        'month-03': {
          alt: 'Month 3 milestone in yellow dress with sunflower',
          badge: 'Month 03',
          caption: 'Bright as a sunflower at three months',
          subcaption: 'Sunny smiles beside her teddy bear',
        },
        'month-04': {
          alt: 'Month 4 milestone framed by pink bougainvillea blooms',
          badge: 'Month 04',
          caption: 'Blossoming smiles at four months',
          subcaption: 'Surrounded by fresh blossoms & joy',
        },
        'month-05': {
          alt: 'Month 5 milestone with golden mangoes',
          badge: 'Month 05',
          caption: 'Sweet golden summer at five months',
          subcaption: 'Sweet as summer mangoes',
        },
        'month-06': {
          alt: 'Month 6 milestone in lavender gown with fairy lights',
          badge: 'Month 06',
          caption: 'Halfway to one — radiant six-month smile',
          subcaption: 'Dressed like a lavender fairy',
        },
        'month-07': {
          alt: 'Month 7 milestone dressed as a little chef',
          badge: 'Month 07',
          caption: 'Our adorable little chef at seven months',
          subcaption: 'Tiny culinary adventures',
        },
        'month-08': {
          alt: 'Month 8 milestone in cream knitted dress',
          badge: 'Month 08',
          caption: 'Playful sparkle at eight months',
          subcaption: 'Little princess glam',
        },
        'month-09': {
          alt: 'Month 9 milestone reaching toward her cake',
          badge: 'Month 09',
          caption: 'Curious eyes and sweet wonders at nine months',
          subcaption: 'Nine months of pure magic',
        },
        'month-10': {
          alt: 'Month 10 milestone clapping joyfully with cake',
          badge: 'Month 10',
          caption: 'Joyful claps at ten months',
          subcaption: 'Ten golden months',
        },
        'month-11': {
          alt: 'Month 11 milestone board reading Tikku 11 Months',
          badge: 'Month 11',
          caption: 'Tikku at eleven months — next stop, first birthday',
          subcaption: 'Counting down to turning ONE',
        },
        'closeup-hat': {
          alt: 'Close-up of baby girl smiling in a floral sunhat',
          badge: 'Portrait',
          caption: 'Innocent Gaze & Pearl Necklace',
          subcaption: '365 days of love, laughter & pure wonder',
        },
        'beach-sunset': {
          alt: 'Baby girl sitting by the beach at golden sunset',
          badge: 'Golden Hour',
          caption: 'In Golden Sunset Rays',
          subcaption: 'Golden sunset memories',
        },
      },
    },
    invitation: {
      eyebrow: 'The Grand Invitation',
      heading: 'A Heartfelt Invitation',
      hintOpen: 'Your gracious presence will add joy to our celebration.',
      hintClosed: 'Tap the white lotus seal to open the invitation.',
      envelopeAria: 'Open invitation envelope',
      sealText: 'Open',
      envelopeGreeting: '|| Jai Bhim ||',
      envelopePrompt: 'Click to open invitation',
      cardGreeting: '|| Jai Bhim ||',
      cardTitle: 'First Birthday & Naming Ceremony',
      verse:
        'We cordially invite you and your family to grace the First Birthday Celebration and Naming Ceremony of our little girl and shower her with your warm blessings.',
      dateText: 'Date: Tuesday, 22 December 2026',
      dateSubtext: 'Tuesday, 22 December 2026',
      timeText: 'Time: 6:00 PM – 10:00 PM',
      timeSubtext: '6:00 PM – 10:00 PM IST',
      venueLabel: 'Venue:',
      venueLines: ['Nityanand Hall,', 'Gupte Road, Dombivli (West)'],
      venueSubtext: 'Nityanand Hall, Gupte Road, Dombivli (West)',
      viewOriginalBtn: 'View Original Card',
      closeEnvelopeBtn: 'Close Envelope',
      originalModalAlt: 'Original Invitation Card',
      originalModalCloseAria: 'Close',
    },
    details: {
      eyebrow: 'A Day to Remember',
      heading: 'Celebration Time & Venue',
      countdownTitle: 'Countdown to the Celebration',
      countdownReached: 'The celebration is today! We look forward to welcoming you.',
      countdownUnits: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
      calendarMonth: 'December 2026',
      calendarDayBadge: 'Tuesday',
      weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
      dateHeading: 'Date: Tuesday, 22 December 2026',
      dateSubheading: 'Tuesday, 22 December 2026',
      watchTitle: 'Evening Celebration',
      watchPill: 'Dinner & Evening Celebration',
      timeHeading: 'Time: 6:00 PM – 10:00 PM',
      timeSubheading: '6:00 PM – 10:00 PM IST',
      venueEyebrow: 'Venue & Directions',
      venueLines: ['Nityanand Hall,', 'Gupte Road, Dombivli (West)'],
      venueSubheading: 'Dombivli West, Maharashtra',
      mapsBtn: 'Get Directions on Maps',
      googleCalBtn: 'Google Cal',
      icsBtn: 'Save (.ics)',
      icsSummary: 'First Birthday & Naming Ceremony',
      icsDescription:
        'We cordially invite you and your family to grace the First Birthday Celebration and Naming Ceremony and bless our little girl.',
      icsLocation: 'Nityanand Hall, Gupte Road, Dombivli (West)',
    },
    family: {
      spiritualGreeting: '|| Jai Bhim ||',
      spiritualSubtitle: 'With Peace, Compassion & Blessings of the Triple Gem',
      buddhaCaption: 'Lord Gautama Buddha',
      ambedkarCaption: 'Dr. Babasaheb Ambedkar',
      bhanteBadge: 'Venerable Bhante',
      bhanteName: 'Rev. K. Lokananda Thero',
      bhanteSubtext: 'Sacred Presence & Noble Blessings',
      stupaAlt: 'Buddhist Stupa and Bodhi Trees',
      familyEyebrow: 'Our Family, Our Happiness',
      familyHeading: 'With Love from Our Family',
      familySubtitle: "Your presence will make our little one's special day even more beautiful.",
      parentsTitle: 'Parents',
      parents: ['Suraj Swapnil Jadhav', 'Sonali Suraj Jadhav'],
      grandparentsTitle: 'Grandparents',
      grandparentsLeft: ['Swapnil Pandurang Jadhav', 'Swapnali Swapnil Jadhav'],
      grandparentsRight: ['Sandeep Bhaguram Tambe', 'Swati Sandeep Tambe'],
      littleInviterLabel: 'Little Inviter:',
      littleInviterName: 'Shivanya Milind Chougule',
      contactsTitle: 'Contact Us:',
      contactsSubtitle: 'Reach out to us for any assistance or directions',
      callBtn: 'Call',
      whatsappBtn: 'WhatsApp',
      whatsappReplyText: '|| Jai Bhim || Thank you for the First Birthday & Naming Ceremony invitation!',
    },
    closing: {
      portraitAlt: 'Happy baby girl in the golden sunset light',
      line1: 'Your presence will add joy to our celebration.',
      line2: 'We look forward to your warm blessings!',
      poeticLine: "Little hands, big dreams — we can't wait to celebrate with you!",
      ctaDefault: 'We Will Definitely Attend!',
      ctaConfirmed: 'Thank You! We Await Your Presence',
      shareBtn: 'Share on WhatsApp',
      confirmedTitle: 'Heartfelt Thanks for Your Warmth!',
      confirmedSubtitle: 'You can also let the family know directly via WhatsApp:',
      confirmedWhatsappBtn: 'Send RSVP on WhatsApp',
      whatsappRsvpMessage:
        '|| Jai Bhim || We will definitely attend the First Birthday & Naming Ceremony on Tuesday, 22 December 2026! Heartfelt blessings to the little princess!',
      footerTop: '|| Jai Bhim || • First Birthday & Naming Ceremony',
      footerBottom: 'Tuesday, 22 December 2026 | Nityanand Hall, Gupte Road, Dombivli (West)',
    },
  },
};
