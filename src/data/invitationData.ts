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
  littleInviterName: 'शिवन्या चौगुले (परी)',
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
      id: 'closeup-hat',
      src: './images/baby-closeup-hat.png',
      alt: 'चिमुकलीचे लाडके हास्य आणि फुलांची टोपी',
      captionMr: 'निरागस नजर आणि मोत्याची माळ',
      captionEn: '365 days of love, laughter & pure wonder',
      objectPosition: '50% 35%',
    },
    {
      id: 'cake-10m',
      src: './images/baby-cake-10m.jpeg',
      alt: 'दहाव्या महिन्याचा आनंद सोहळा',
      captionMr: 'दहाव्या महिन्याचा गोड क्षण',
      captionEn: 'Sweet ten-month celebration',
      objectPosition: '50% 28%',
    },
    {
      id: 'beach-sunset',
      src: './images/baby-beach-sunset.jpeg',
      alt: 'सूर्यास्ताच्या सोबतीने पहिल्या वाढदिवसाची झलक',
      captionMr: 'सूर्यास्ताच्या सोनेरी किरणात',
      captionEn: 'Golden sunset memories',
      objectPosition: '55% 28%',
    },
    {
      id: 'hat-balloon',
      src: './images/baby-hat-balloon.png',
      alt: 'समुद्रकिनाऱ्यावरची गोड चिमुकली',
      captionMr: 'निरागस सौंदर्य आणि सागरी किनारा',
      captionEn: 'Serene seaside portrait',
      objectPosition: '50% 35%',
    },
    {
      id: 'crawling',
      src: './images/baby-crawling.jpeg',
      alt: 'पहिल्या पावलांची गोड सुरुवात',
      captionMr: 'इवलेसे हात आणि मोठी स्वप्ने',
      captionEn: 'Little hands, endless dreams',
      objectPosition: '52% 38%',
    },
  ] as GalleryPhoto[],
};
