export type Language = 'mr' | 'en';

export interface TranslationDictionary {
  meta: {
    pageTitle: string;
  };
  header: {
    greeting: string;
    navAriaLabel: string;
    navItems: {
      hero: string;
      princess: string;
      celebrations: string;
      details: string;
      memories: string;
      closing: string;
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
    firstBirthday: string;
    namingCeremony: string;
    ampersand: string;
    portraitAlt: string;
    welcomeMessage: string;
    familyLine: string;
    scrollCue: string;
  };
  princess: {
    sectionLabel: string;
    heading: string;
    babyName: string;
    nameSubtext: string;
    portraitAlt: string;
    introParagraph1: string;
    introParagraph2: string;
    detailBadge: string;
    detailCaption: string;
  };
  celebrations: {
    eyebrow: string;
    heading: string;
    birthday: {
      label: string;
      title: string;
      subtitle: string;
      message: string;
      photoAlt: string;
    };
    naming: {
      label: string;
      title: string;
      subtitle: string;
      message: string;
      photoAlt: string;
    };
  };
  details: {
    eyebrow: string;
    heading: string;
    subtext: string;
    countdownTitle: string;
    countdownUnits: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    dateLabel: string;
    dateValue: string;
    timeLabel: string;
    timeValue: string;
    venueLabel: string;
    venueName: string;
    venueAddress: string;
    mapsBtn: string;
    googleCalBtn: string;
    icsBtn: string;
    icsSummary: string;
    icsDescription: string;
    icsLocation: string;
    viewOriginalBtn: string;
    originalModalAlt: string;
    originalModalCloseAria: string;
    familyHeading: string;
    parentsTitle: string;
    parents: [string, string];
    grandparentsTitle: string;
    grandparentsLeft: [string, string];
    grandparentsRight: [string, string];
    littleInviterLabel: string;
    littleInviterName: string;
    bhanteLabel: string;
    bhanteName: string;
    contactsLabel: string;
    callBtn: string;
    whatsappBtn: string;
    whatsappGreeting: string;
  };
  memories: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    sequenceLabel: string;
    scrollHint: string;
    zoomLabel: string;
    kineticEyebrow: string;
    kineticHeading: string;
    kineticHint: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
    items: Record<
      string,
      {
        alt: string;
        monthLabel: string;
        caption: string;
      }
    >;
  };
  closing: {
    portraitAlt: string;
    thankYou: string;
    invitationText: string;
    familySignatureLabel: string;
    familySignature: string;
    greeting: string;
    rsvpBtn: string;
    rsvpConfirmedBtn: string;
    shareBtn: string;
    confirmedNote: string;
    whatsappRsvpBtn: string;
    whatsappRsvpMessage: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  mr: {
    meta: {
      pageTitle: 'नमो बुद्धाय — प्रथम वाढदिवस व नामकरण सोहळा',
    },
    header: {
      greeting: 'नमो बुद्धाय',
      navAriaLabel: 'विभाग नेव्हिगेशन',
      navItems: {
        hero: 'प्रारंभ',
        princess: 'राजकुमारी',
        celebrations: 'सोहळे',
        details: 'स्थळ व वेळ',
        memories: 'आठवणी',
        closing: 'निमंत्रण',
      },
      shareLabel: 'शेअर करा',
      shareAriaLabel: 'WhatsApp वर आमंत्रण शेअर करा',
      musicLabel: 'संगीत',
      musicPlayAria: 'पार्श्वसंगीत सुरू करा',
      musicPauseAria: 'पार्श्वसंगीत थांबवा',
      whatsappShareFooter: 'आमंत्रण पहा:',
    },
    hero: {
      greeting: 'नमो बुद्धाय',
      firstBirthday: 'प्रथम वाढदिवस',
      namingCeremony: 'नामकरण सोहळा',
      ampersand: 'व',
      portraitAlt: 'आमची लाडकी चिमुकली — छायाचित्र',
      welcomeMessage:
        'प्रथम वाढदिवसानिमित्त व नामकरण सोहळ्यानिमित्त आपण सहकुटुंब उपस्थित राहून तिला आशीर्वाद द्यावेत, ही नम्र विनंती.',
      familyLine: 'जाधव व तांबे परिवार, डोंबिवली (पश्चिम)',
      scrollCue: 'पुढे पहा',
    },
    princess: {
      sectionLabel: 'तिची गोड ओळख',
      heading: 'आमची लाडकी राजकुमारी',
      babyName: 'टिक्कु',
      nameSubtext: 'अनामिका ते लाडकी टिक्कु — नव्या नावाच्या उंबरठ्यावर',
      portraitAlt: 'लाडकी टिक्कु गुलाबी फ्रॉकमध्ये हसताना',
      introParagraph1:
        'एक सुंदर वर्ष, असंख्य गोड आठवणी आणि निरागस हास्याने उजळलेला आमचा प्रत्येक दिवस. तिच्या आगमनाने आमच्या घराला नवं तेज आणि असीम आनंद मिळाला.',
      introParagraph2:
        'तिचे छोटेसे हात, चमकणारे डोळे आणि पहिले पाऊल — या प्रत्येक क्षणाने आमच्या संपूर्ण कुटुंबाच्या आयुष्यात प्रेमाची एक अविस्मरणीय कथा लिहिली आहे.',
      detailBadge: '१',
      detailCaption: 'प्रेम व आनंदाचे पहिले वर्ष',
    },
    celebrations: {
      eyebrow: 'दोन मंगल सोहळे',
      heading: 'आनंद आणि आशीर्वादाचा संगम',
      birthday: {
        label: 'सोहळा पहिला',
        title: 'प्रथम वाढदिवस',
        subtitle: 'गोड आठवणींचे पहिले वर्ष',
        message:
          '३६५ दिवसांच्या निरागस हास्याचा, गोड खोड्यांचा आणि भरभरून मिळालेल्या प्रेमाचा हा पहिला मंगल वाढदिवस.',
        photoAlt: 'दहाव्या महिन्याच्या केकसोबत चिमुकली आनंदात टाळ्या वाजवताना',
      },
      naming: {
        label: 'सोहळा दुसरा',
        title: 'नामकरण सोहळा',
        subtitle: 'सुंदर नाव, एका नव्या पर्वाची सुरुवात',
        message:
          'बुद्ध वंदना, मंगल संस्कार आणि वडीलधाऱ्यांच्या शुभाशीर्वादाने चिमुकलीला तिच्या आयुष्यभराचे सुंदर नाव अर्पण करण्याचा पावन सोहळा.',
        photoAlt: 'गुलाबी फुलांच्या घेऱ्यात हसणारी चिमुकली',
      },
    },
    details: {
      eyebrow: 'सोहळ्याचे निमंत्रण',
      heading: 'मंगल सोहळ्याची वेळ व स्थळ',
      subtext: 'आपल्या स्नेहपूर्ण उपस्थितीची आम्ही आतुरतेने वाट पाहत आहोत.',
      countdownTitle: 'सोहळ्याची आतुरता',
      countdownUnits: {
        days: 'दिवस',
        hours: 'तास',
        minutes: 'मिनिटे',
        seconds: 'सेकंद',
      },
      dateLabel: 'दिनांक',
      dateValue: 'मंगळवार, २२ डिसेंबर २०२६',
      timeLabel: 'वेळ',
      timeValue: 'सायंकाळी ६ ते १०',
      venueLabel: 'स्थळ',
      venueName: 'नित्यानंद हॉल',
      venueAddress: 'गुप्ते रोड, डोंबिवली (पश्चिम)',
      mapsBtn: 'Google Maps दिशा पहा',
      googleCalBtn: 'Google Calendar',
      icsBtn: 'कॅलेंडर (.ics)',
      icsSummary: 'प्रथम वाढदिवस व नामकरण सोहळा',
      icsDescription:
        'प्रथम वाढदिवसानिमित्त व नामकरण सोहळ्यानिमित्त आपण सहकुटुंब उपस्थित राहून तिला आशीर्वाद द्यावेत, ही नम्र विनंती.',
      icsLocation: 'नित्यानंद हॉल, गुप्ते रोड, डोंबिवली (पश्चिम)',
      viewOriginalBtn: 'मूळ निमंत्रण पत्रिका पहा',
      originalModalAlt: 'मूळ निमंत्रण पत्रिका',
      originalModalCloseAria: 'बंद करा',
      familyHeading: 'स्नेही परिवार व निमंत्रक',
      parentsTitle: 'आई-वडील',
      parents: ['सुरज स्वप्नील जाधव', 'सोनाली सुरज जाधव'],
      grandparentsTitle: 'आजी-आजोबा',
      grandparentsLeft: ['स्वप्नील पांडुरंग जाधव', 'स्वप्नाली स्वप्नील जाधव'],
      grandparentsRight: ['संदीप भगुराम तांबे', 'स्वाती संदीप तांबे'],
      littleInviterLabel: 'चिमुकली निमंत्रक:',
      littleInviterName: 'शिवन्या चौगुले (परी)',
      bhanteLabel: 'भंते (पावन सानिध्य):',
      bhanteName: 'Rev. K. Lokananda Thero',
      contactsLabel: 'संपर्क:',
      callBtn: 'कॉल करा',
      whatsappBtn: 'WhatsApp',
      whatsappGreeting: 'नमो बुद्धाय! प्रथम वाढदिवस व नामकरण सोहळ्याच्या आमंत्रणाबद्दल धन्यवाद.',
    },
    memories: {
      eyebrow: 'पहिल्या वर्षाचा प्रवास',
      heading: 'तिच्या आठवणींचा अनमोल अल्बम',
      subtitle: 'प्रत्येक महिन्याचा एक गोड टप्पा — स्क्रोल करा किंवा स्लायडर फिरवा.',
      sequenceLabel: 'महिनानिहाय स्क्रोल प्रवास',
      scrollHint: 'स्क्रोल करत रहा — पुढचा महिना उलगडेल',
      zoomLabel: 'मोठा फोटो पहा',
      kineticEyebrow: '३डी पॅरॅलॅक्स व कायनेटिक स्लायडर',
      kineticHeading: 'आठवणींचा ३डी झोका',
      kineticHint: 'स्वाईप करा, ड्रॅग करा किंवा खालील टप्प्यावर क्लिक करा',
      closeAria: 'बंद करा',
      prevAria: 'मागील फोटो',
      nextAria: 'पुढील फोटो',
      items: {
        'month-02': {
          alt: 'दुसरा महिना — तथागत बुद्ध आणि धम्माच्या सानिध्यात चिमुकली',
          monthLabel: 'महिना २',
          caption: 'निळ्या पाकळ्यांमध्ये दुसऱ्या महिन्याचा मंगल क्षण',
        },
        'month-03': {
          alt: 'तिसरा महिना — पिवळ्या फ्रॉक आणि सूर्यफुलासोबत चिमुकली',
          monthLabel: 'महिना ३',
          caption: 'सूर्यफुलासारखं तेज आणि तिसरा महिना',
        },
        'month-04': {
          alt: 'चौथा महिना — गुलाबी बोगनवेलिया फुलांमध्ये हसणारी चिमुकली',
          monthLabel: 'महिना ४',
          caption: 'बहरलेल्या गुलाबी फुलांसोबत चौथ्या महिन्याचा आनंद',
        },
        'month-05': {
          alt: 'पाचवा महिना — सोनेरी आंब्यांच्या सोबतीने पाचवा महिना',
          monthLabel: 'महिना ५',
          caption: 'गोड आंब्यांसारखा मधुर पाचवा महिना',
        },
        'month-06': {
          alt: 'सहावा महिना — लॅव्हेंडर फ्रॉकमध्ये आनंदी चिमुकली',
          monthLabel: 'महिना ६',
          caption: 'अर्ध्या वर्षाचा आनंद सोहळा — सहावा महिना',
        },
        'month-07': {
          alt: 'सातवा महिना — छोट्या शेफच्या टोपीत चिमुकली',
          monthLabel: 'महिना ७',
          caption: 'आमची लाडकी छोटी शेफ — सातवा महिना',
        },
        'month-08': {
          alt: 'आठवा महिना — पांढऱ्या लोकरीच्या फ्रॉकमध्ये हसरी चिमुकली',
          monthLabel: 'महिना ८',
          caption: 'गोड हास्य आणि लाडकी आठवण — आठवा महिना',
        },
        'month-09': {
          alt: 'नववा महिना — केक आणि निळ्या ड्रेसमधील चिमुकली',
          monthLabel: 'महिना ९',
          caption: 'कुतूहलाने भरलेले डोळे — नववा महिना',
        },
        'month-10': {
          alt: 'दहावा महिना — केकसमोर टाळ्या वाजवणारी चिमुकली',
          monthLabel: 'महिना १०',
          caption: 'आनंदाने टाळ्यांचा गजर — दहावा महिना',
        },
        'month-11': {
          alt: 'अकरावा महिना — टिक्कु गुलाबी गाऊनमध्ये पहिल्या वाढदिवसाच्या उंबरठ्यावर',
          monthLabel: 'महिना ११',
          caption: 'टिक्कुचा अकरावा महिना — आता प्रतीक्षा पहिल्या वाढदिवसाची',
        },
        'closeup-hat': {
          alt: 'फुलांच्या टोपीत निरागस पाहणारी चिमुकली',
          monthLabel: 'विशेष क्षण',
          caption: 'मोत्यांची माळ आणि निरागस नजर',
        },
        'beach-sunset': {
          alt: 'सूर्यास्ताच्या सोनेरी प्रकाशात सागरकिनाऱ्यावर चिमुकली',
          monthLabel: 'सुवर्ण संध्या',
          caption: 'सूर्यास्ताच्या सोनेरी किरणात गोड आठवण',
        },
      },
    },
    closing: {
      portraitAlt: 'सूर्यास्ताच्या सोनेरी किरणात आनंदी चिमुकली',
      thankYou: 'आपली उपस्थिती आमच्या आनंदात भर घालेल.',
      invitationText:
        'निरागस हास्याचा हा सोहळा आपल्या स्नेहपूर्ण सहवासाने आणि आशीर्वादाने अधिकच अविस्मरणीय होईल. आपल्या आगमनाची आम्ही मनःपूर्वक प्रतीक्षा करत आहोत.',
      familySignatureLabel: 'निमंत्रक परिवार',
      familySignature: 'सुरज व सोनाली जाधव • जाधव व तांबे परिवार',
      greeting: 'नमो बुद्धाय',
      rsvpBtn: 'आम्ही नक्की येणार!',
      rsvpConfirmedBtn: 'धन्यवाद! आपली वाट पाहत आहोत',
      shareBtn: 'WhatsApp वर शेअर करा',
      confirmedNote: 'आपल्या स्नेहाबद्दल मनःपूर्वक आभार! हवं असल्यास WhatsApp वर संदेश पाठवू शकता:',
      whatsappRsvpBtn: 'WhatsApp वर कळवा',
      whatsappRsvpMessage:
        'नमो बुद्धाय! आम्ही मंगळवार, २२ डिसेंबर २०२६ रोजी होणाऱ्या प्रथम वाढदिवस व नामकरण सोहळ्यास नक्की उपस्थित राहणार आहोत!',
    },
  },
  en: {
    meta: {
      pageTitle: 'Namo Buddhay — First Birthday & Naming Ceremony',
    },
    header: {
      greeting: 'Namo Buddhay',
      navAriaLabel: 'Section navigation',
      navItems: {
        hero: 'Welcome',
        princess: 'Princess',
        celebrations: 'Celebrations',
        details: 'Details',
        memories: 'Memories',
        closing: 'RSVP',
      },
      shareLabel: 'Share',
      shareAriaLabel: 'Share invitation on WhatsApp',
      musicLabel: 'Music',
      musicPlayAria: 'Play background music',
      musicPauseAria: 'Pause background music',
      whatsappShareFooter: 'View Invitation:',
    },
    hero: {
      greeting: 'Namo Buddhay',
      firstBirthday: 'FIRST BIRTHDAY',
      namingCeremony: 'NAMING CEREMONY',
      ampersand: '&',
      portraitAlt: 'Portrait of our little princess',
      welcomeMessage:
        'With joyful hearts, we invite you and your family to bless our little girl as we celebrate her First Birthday and Naming Ceremony.',
      familyLine: 'Jadhav & Tambe Family • Dombivli (West)',
      scrollCue: 'Scroll to explore',
    },
    princess: {
      sectionLabel: 'Her Beautiful Introduction',
      heading: 'Meet Our Little Princess',
      babyName: 'Tikku',
      nameSubtext: 'Awaiting Her Blessed Name at the Naming Ceremony',
      portraitAlt: 'Little Tikku smiling sweetly in a pastel pink dress',
      introParagraph1:
        'One magical year, countless tender smiles, and a lifetime of love unfolding before our eyes. Her arrival filled our home with quiet grace, warmth, and endless laughter.',
      introParagraph2:
        'Every tiny gesture, curious glance, and joyful clap has turned these twelve months into a treasured storybook we cannot wait to celebrate with the people we love most.',
      detailBadge: '1',
      detailCaption: 'First Year of Love & Wonder',
    },
    celebrations: {
      eyebrow: 'Two Special Celebrations',
      heading: 'A Union of Joy & Blessings',
      birthday: {
        label: 'Celebration I',
        title: 'FIRST BIRTHDAY',
        subtitle: 'One Year of Little Wonders',
        message:
          'Celebrating 365 days of innocent giggles, cherished milestones, and the pure happiness she brings into every single morning.',
        photoAlt: 'Baby girl happily clapping beside her tenth-month birthday cake',
      },
      naming: {
        label: 'Celebration II',
        title: 'NAMING CEREMONY',
        subtitle: 'A Beautiful Name, A New Beginning',
        message:
          'Honoring a sacred tradition as she receives her blessed name surrounded by Buddha Vandana, family warmth, and elders’ blessings.',
        photoAlt: 'Baby girl smiling surrounded by soft pink blossoms',
      },
    },
    details: {
      eyebrow: 'Join Us for the Celebration',
      heading: 'Event Details',
      subtext: 'We look forward to welcoming you with warmth and gratitude.',
      countdownTitle: 'Counting Down to the Celebration',
      countdownUnits: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
      dateLabel: 'Date',
      dateValue: 'Tuesday, 22 December 2026',
      timeLabel: 'Time',
      timeValue: '6:00 PM – 10:00 PM',
      venueLabel: 'Venue',
      venueName: 'Nityanand Hall',
      venueAddress: 'Gupte Road, Dombivli (West)',
      mapsBtn: 'Open in Google Maps',
      googleCalBtn: 'Google Calendar',
      icsBtn: 'Save (.ics)',
      icsSummary: 'First Birthday & Naming Ceremony',
      icsDescription:
        'We cordially invite you and your family to grace the First Birthday Celebration and Naming Ceremony of our little girl.',
      icsLocation: 'Nityanand Hall, Gupte Road, Dombivli (West)',
      viewOriginalBtn: 'View Original Invitation Card',
      originalModalAlt: 'Original Invitation Card',
      originalModalCloseAria: 'Close',
      familyHeading: 'With Love From Our Family',
      parentsTitle: 'Parents',
      parents: ['Suraj Swapnil Jadhav', 'Sonali Suraj Jadhav'],
      grandparentsTitle: 'Grandparents',
      grandparentsLeft: ['Swapnil Pandurang Jadhav', 'Swapnali Swapnil Jadhav'],
      grandparentsRight: ['Sandeep Bhaguram Tambe', 'Swati Sandeep Tambe'],
      littleInviterLabel: 'Little Inviter:',
      littleInviterName: 'Shivanya Chougule (Pari)',
      bhanteLabel: 'Venerable Bhante:',
      bhanteName: 'Rev. K. Lokananda Thero',
      contactsLabel: 'Contact:',
      callBtn: 'Call',
      whatsappBtn: 'WhatsApp',
      whatsappGreeting: 'Namo Buddhay! Thank you for the First Birthday & Naming Ceremony invitation.',
    },
    memories: {
      eyebrow: 'A Journey Through Her First Year',
      heading: 'Baby Memories',
      subtitle: 'Cherished moments from month to month — scroll the timeline or glide the 3D deck.',
      sequenceLabel: 'Scroll-Driven Timeline',
      scrollHint: 'Keep scrolling to reveal the next month',
      zoomLabel: 'View Full Photo',
      kineticEyebrow: '3D Parallax & Kinetic Slider',
      kineticHeading: 'Interactive 3D Memory Deck',
      kineticHint: 'Drag, swipe, or tap any milestone pill to glide through her photos',
      closeAria: 'Close gallery',
      prevAria: 'Previous photograph',
      nextAria: 'Next photograph',
      items: {
        'month-02': {
          alt: 'Month 2 milestone beside Buddha statue and Dhamma book',
          monthLabel: 'Month 02',
          caption: 'Two months blessed with peace and blue petals',
        },
        'month-03': {
          alt: 'Month 3 milestone in yellow dress with sunflower',
          monthLabel: 'Month 03',
          caption: 'Bright as a sunflower at three months',
        },
        'month-04': {
          alt: 'Month 4 milestone framed by pink bougainvillea blooms',
          monthLabel: 'Month 04',
          caption: 'Blossoming smiles at four months',
        },
        'month-05': {
          alt: 'Month 5 milestone with golden mangoes',
          monthLabel: 'Month 05',
          caption: 'Sweet golden summer at five months',
        },
        'month-06': {
          alt: 'Month 6 milestone in lavender gown with fairy lights',
          monthLabel: 'Month 06',
          caption: 'Halfway to one — radiant six-month smile',
        },
        'month-07': {
          alt: 'Month 7 milestone dressed as a little chef',
          monthLabel: 'Month 07',
          caption: 'Our adorable little chef at seven months',
        },
        'month-08': {
          alt: 'Month 8 milestone in cream knitted dress',
          monthLabel: 'Month 08',
          caption: 'Playful sparkle at eight months',
        },
        'month-09': {
          alt: 'Month 9 milestone reaching toward her cake',
          monthLabel: 'Month 09',
          caption: 'Curious eyes and sweet wonders at nine months',
        },
        'month-10': {
          alt: 'Month 10 milestone clapping joyfully with cake',
          monthLabel: 'Month 10',
          caption: 'Joyful claps at ten months',
        },
        'month-11': {
          alt: 'Month 11 milestone board reading Tikku 11 Months',
          monthLabel: 'Month 11',
          caption: 'Tikku at eleven months — next stop, first birthday',
        },
        'closeup-hat': {
          alt: 'Close-up portrait wearing floral sunhat and pearls',
          monthLabel: 'Portrait',
          caption: 'Innocent gaze & delicate pearls',
        },
        'beach-sunset': {
          alt: 'Baby girl by the beach at golden sunset',
          monthLabel: 'Golden Hour',
          caption: 'Warm sunset memories by the shore',
        },
      },
    },
    closing: {
      portraitAlt: 'Happy baby girl in warm sunset light',
      thankYou: 'Thank You for Being Part of Our Story',
      invitationText:
        'Your presence, warmth, and blessings will make our little one’s First Birthday and Naming Ceremony truly unforgettable. We await the joy of celebrating together.',
      familySignatureLabel: 'With Warmest Regards',
      familySignature: 'Suraj & Sonali Jadhav • Jadhav & Tambe Family',
      greeting: 'Namo Buddhay',
      rsvpBtn: 'We Will Join the Celebration',
      rsvpConfirmedBtn: 'Thank You — We Await Your Presence',
      shareBtn: 'Share on WhatsApp',
      confirmedNote: 'With heartfelt gratitude! You may also message the family directly on WhatsApp:',
      whatsappRsvpBtn: 'Send RSVP on WhatsApp',
      whatsappRsvpMessage:
        'Namo Buddhay! We will gladly join the First Birthday & Naming Ceremony celebration on Tuesday, 22 December 2026!',
    },
  },
};
