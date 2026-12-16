export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  captionMr: string;
  captionEn: string;
  objectPosition: string;
}

export interface ContactPerson {
  display: string;
  tel: string;
  whatsapp: string;
}

export const INVITATION_DATA = {
  spiritualGreeting: '॥ जय भीम ॥',
  eventTitle: 'प्रथम वाढदिवस व नामकरण सोहळा',
  eventSubtitleEn: 'First Birthday Celebration & Naming Ceremony',
  invitationVerse:
    'प्रथम वाढदिवसानिमित्त व नामकरण सोहळ्यानिमित्त आपण सहकुटुंब उपस्थित राहून तिला आशीर्वाद द्यावेत, ही नम्र विनंती.',
  storyLine: 'एक सुंदर वर्ष, असंख्य गोड आठवणी आणि आनंदाचे अनमोल क्षण...',
  storyLinesPoetic: [
    'एक सुंदर वर्ष,',
    'असंख्य गोड आठवणी,',
    'तिचं पहिलं हसू आणि पहिली पावलं,',
    'आणि आनंदाचे अनमोल क्षण...',
  ],
  celebrations: [
    {
      id: 'birthday',
      titleMr: 'प्रथम वाढदिवस',
      subtitleEn: 'One Year of Happiness',
      taglineEn: 'One Year of Little Wonders',
      descriptionMr:
        'निरागस हास्याने आणि गोड खोड्यांनी भरलेले पहिले वर्ष साजरे करण्याचा मंगल दिवस.',
    },
    {
      id: 'naming',
      titleMr: 'नामकरण सोहळा',
      subtitleEn: 'A Beautiful Name, A New Beginning',
      taglineEn: 'Blessed with Grace & Love',
      descriptionMr:
        'बुद्ध वंदना आणि वडीलधाऱ्यांच्या आशीर्वादाने चिमुकलीच्या आयुष्यातील नव्या पर्वाची सुरुवात.',
    },
  ],
  dateMr: 'दिनांक: मंगळवार, २२ डिसेंबर २०२६',
  dateShortMr: 'मंगळवार, २२ डिसेंबर २०२६',
  dateEn: 'Tuesday, 22 December 2026',
  timeMr: 'वेळ: सायंकाळी ६ ते १०',
  timeShortMr: 'सायंकाळी ६ ते १०',
  timeEn: '6:00 PM – 10:00 PM IST',
  venueLabelMr: 'स्थळ:',
  venueLinesMr: ['नित्यानंद हॉल,', 'गुप्ते रोड, डोंबिवली (पश्चिम)'],
  venueFullMr: 'नित्यानंद हॉल, गुप्ते रोड, डोंबिवली (पश्चिम)',
  venueFullEn: 'Nityanand Hall, Gupte Road, Dombivli (West)',
  eventIsoStart: '2026-12-22T18:00:00+05:30',
  eventIsoEnd: '2026-12-22T22:00:00+05:30',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nityanand+Hall+Gupte+Road+Dombivli+West+Maharashtra',
  parentsTitle: 'आई-वडील',
  parents: ['सुरज स्वप्नील जाधव', 'सोनाली सुरज जाधव'],
  grandparentsTitle: 'आजी-आजोबा',
  grandparentsLeft: ['स्वप्नील पांडुरंग जाधव', 'स्वप्नाली स्वप्नील जाधव'],
  grandparentsRight: ['संदीप भगुराम तांबे', 'स्वाती संदीप तांबे'],
  littleInviterLabel: 'चिमुकली निमंत्रक:',
  littleInviterName: 'शिवन्या मिलिंद चौगुले',
  bhanteTitle: 'भंते',
  bhanteName: 'Rev. K. Lokananda Thero',
  contactsTitle: 'संपर्क:',
  contacts: [
    {
      display: '+91 81695 85332',
      tel: 'tel:+918169585332',
      whatsapp: '918169585332',
    },
    {
      display: '+91 96533 30913',
      tel: 'tel:+919653330913',
      whatsapp: '919653330913',
    },
  ] as ContactPerson[],
  closingLine1: 'आपली उपस्थिती आमच्या आनंदात भर घालेल.',
  closingLine2: 'आपल्या आशीर्वादाची अपेक्षा!',
  heroCta: 'आमंत्रण पहा',
  closingCta: 'आम्ही नक्की येणार!',
  assets: {
    buddha: './images/buddha-medallion.png',
    ambedkar: './images/ambedkar-medallion.png',
    babyHero: './images/baby-card-portrait.png',
    stupa: './images/stupa-banner.png',
    originalCard: './images/invitation-original.jpeg',
    babyCake10m: './images/baby-cake-10m.jpeg',
    babyCrawling: './images/baby-crawling.jpeg',
    babyHatBalloon: './images/baby-hat-balloon.png',
    babyBeachSunset: './images/baby-beach-sunset.jpeg',
    babyCloseupHat: './images/baby-closeup-hat.png',
  },
  gallery: [
    {
      id: 'month-02',
      src: './images/milestones/month-02.jpg',
      alt: 'दुसरा महिना — तथागत बुद्ध आणि धम्माच्या सानिध्यात चिमुकली',
      captionMr: 'निळ्या पाकळ्यांमध्ये दुसऱ्या महिन्याचा मंगल क्षण',
      captionEn: 'Two months blessed with peace and blue petals',
      objectPosition: '50% 42%',
    },
    {
      id: 'month-03',
      src: './images/milestones/month-03.jpg',
      alt: 'तिसरा महिना — पिवळ्या फ्रॉक आणि सूर्यफुलासोबत चिमुकली',
      captionMr: 'सूर्यफुलासारखं तेज आणि तिसरा महिना',
      captionEn: 'Bright as a sunflower at three months',
      objectPosition: '50% 35%',
    },
    {
      id: 'month-04',
      src: './images/milestones/month-04.jpg',
      alt: 'चौथा महिना — गुलाबी बोगनवेलिया फुलांमध्ये हसणारी चिमुकली',
      captionMr: 'बहरलेल्या फुलांसोबत चौथ्या महिन्याचा आनंद',
      captionEn: 'Blossoming smiles at four months',
      objectPosition: '50% 38%',
    },
    {
      id: 'month-05',
      src: './images/milestones/month-05.jpg',
      alt: 'पाचवा महिना — सोनेरी आंब्यांच्या सोबतीने पाचवा महिना',
      captionMr: 'गोड आंब्यांसारखा मधुर पाचवा महिना',
      captionEn: 'Sweet golden summer at five months',
      objectPosition: '36% 35%',
    },
    {
      id: 'month-06',
      src: './images/milestones/month-06.jpg',
      alt: 'सहावा महिना — लॅव्हेंडर फ्रॉकमध्ये आनंदी चिमुकली',
      captionMr: 'अर्ध्या वर्षाचा आनंद सोहळा — सहावा महिना',
      captionEn: 'Halfway to one — radiant six-month smile',
      objectPosition: '55% 32%',
    },
    {
      id: 'month-07',
      src: './images/milestones/month-07.jpg',
      alt: 'सातवा महिना — छोट्या शेफच्या टोपीत चिमुकली',
      captionMr: 'आमची लाडकी छोटी शेफ — सातवा महिना',
      captionEn: 'Our adorable little chef at seven months',
      objectPosition: '52% 28%',
    },
    {
      id: 'month-08',
      src: './images/milestones/month-08.jpg',
      alt: 'आठवा महिना — पांढऱ्या लोकरीच्या फ्रॉकमध्ये हसरी चिमुकली',
      captionMr: 'गोड हास्य आणि लाडकी आठवण — आठवा महिना',
      captionEn: 'Playful sparkle at eight months',
      objectPosition: '50% 30%',
    },
    {
      id: 'month-09',
      src: './images/milestones/month-09.jpg',
      alt: 'नववा महिना — केक आणि निळ्या ड्रेसमधील चिमुकली',
      captionMr: 'कुतूहलाने भरलेले डोळे — नववा महिना',
      captionEn: 'Curious eyes and sweet wonders at nine months',
      objectPosition: '45% 30%',
    },
    {
      id: 'month-10',
      src: './images/milestones/month-10.jpg',
      alt: 'दहावा महिना — केकसमोर टाळ्या वाजवणारी चिमुकली',
      captionMr: 'आनंदाने टाळ्यांचा गजर — दहावा महिना',
      captionEn: 'Joyful claps at ten months',
      objectPosition: '52% 35%',
    },
    {
      id: 'month-11',
      src: './images/milestones/month-11.jpg',
      alt: 'अकरावा महिना — टिक्कू गुलाबी गाऊनमध्ये पहिल्या वाढदिवसाच्या उंबरठ्यावर',
      captionMr: 'टिक्कूचा अकरावा महिना — आता प्रतीक्षा पहिल्या वाढदिवसाची',
      captionEn: 'Tikku at eleven months — next stop, first birthday',
      objectPosition: '52% 38%',
    },
    {
      id: 'closeup-hat',
      src: './images/baby-closeup-hat.png',
      alt: 'चिमुकलीचे लाडके हास्य आणि फुलांची टोपी',
      captionMr: 'निरागस नजर आणि मोत्याची माळ',
      captionEn: '365 days of love, laughter & pure wonder',
      objectPosition: '50% 35%',
    },
    {
      id: 'beach-sunset',
      src: './images/baby-beach-sunset.jpeg',
      alt: 'सूर्यास्ताच्या सोबतीने पहिल्या वाढदिवसाची झलक',
      captionMr: 'सूर्यास्ताच्या सोनेरी किरणात',
      captionEn: 'Golden sunset memories',
      objectPosition: '55% 28%',
    },
  ] as GalleryPhoto[],
};
