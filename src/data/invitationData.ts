export interface GalleryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  objectPosition: string;
}

export interface ContactPerson {
  display: string;
  tel: string;
  whatsapp: string;
}

export const INVITATION_DATA = {
  eventIsoStart: '2026-12-22T18:00:00+05:30',
  eventIsoEnd: '2026-12-22T22:00:00+05:30',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nityanand+Hall+Gupte+Road+Dombivli+West+Maharashtra',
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
  assets: {
    heroPortrait: './images/baby-closeup-hat.png',
    princessPortrait: './images/milestones/month-11.jpg',
    firstBirthdayPhoto: './images/milestones/month-10.jpg',
    namingCeremonyPhoto: './images/milestones/month-04.jpg',
    closingPortrait: './images/baby-beach-sunset.jpeg',
    buddha: './images/buddha-medallion.png',
    ambedkar: './images/ambedkar-medallion.png',
    originalCard: './images/invitation-original.jpeg',
  },
  gallery: [
    {
      id: 'month-02',
      src: './images/milestones/month-02.jpg',
      width: 1024,
      height: 576,
      objectPosition: '50% 42%',
    },
    {
      id: 'month-03',
      src: './images/milestones/month-03.jpg',
      width: 863,
      height: 1024,
      objectPosition: '50% 35%',
    },
    {
      id: 'month-04',
      src: './images/milestones/month-04.jpg',
      width: 835,
      height: 1024,
      objectPosition: '50% 38%',
    },
    {
      id: 'month-05',
      src: './images/milestones/month-05.jpg',
      width: 1024,
      height: 805,
      objectPosition: '36% 35%',
    },
    {
      id: 'month-06',
      src: './images/milestones/month-06.jpg',
      width: 773,
      height: 1024,
      objectPosition: '55% 32%',
    },
    {
      id: 'month-07',
      src: './images/milestones/month-07.jpg',
      width: 1024,
      height: 657,
      objectPosition: '52% 28%',
    },
    {
      id: 'month-08',
      src: './images/milestones/month-08.jpg',
      width: 1024,
      height: 645,
      objectPosition: '50% 30%',
    },
    {
      id: 'month-09',
      src: './images/milestones/month-09.jpg',
      width: 768,
      height: 1024,
      objectPosition: '45% 30%',
    },
    {
      id: 'month-10',
      src: './images/milestones/month-10.jpg',
      width: 768,
      height: 1024,
      objectPosition: '52% 35%',
    },
    {
      id: 'month-11',
      src: './images/milestones/month-11.jpg',
      width: 768,
      height: 1024,
      objectPosition: '52% 38%',
    },
    {
      id: 'closeup-hat',
      src: './images/baby-closeup-hat.png',
      width: 959,
      height: 1280,
      objectPosition: '50% 38%',
    },
    {
      id: 'beach-sunset',
      src: './images/baby-beach-sunset.jpeg',
      width: 1200,
      height: 1600,
      objectPosition: '56% 28%',
    },
  ] as GalleryPhoto[],
};
