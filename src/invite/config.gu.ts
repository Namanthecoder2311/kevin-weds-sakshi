// ─────────────────────────────────────────────────────────────
//  THE GUJARATI INVITATION: its own copy of all the words.
//  It starts as an exact copy of the English (config.ts). Changing
//  anything here never changes the English invitation.
// ─────────────────────────────────────────────────────────────
import { COUPLE as ENGLISH_COUPLE, HOME_VENUE as HOME, PHOTOS as PICTURES, SIDE, VENUE as PLACE } from './config';

export const COUPLE = { ...ENGLISH_COUPLE, bride: 'Sakshi', groom: 'Kevin' };

/** The three blessings at the top of the main card. */
export const INVOCATIONS = ['Shree Vishal Mata Namah', 'Shree Ganeshay Namah', 'Shree Mahaviray Namah'];

/** The blessings above the palace doors (left, centre, right). */
export const BLESSINGS = ['શ્રી વિશલ માતા નમઃ', 'શ્રી ગણેશાય નમઃ', 'શ્રી મહાવીરાય નમઃ'];

/** Movie-trailer title cards shown before the doors. */
export const TRAILER = ['A Kevin Production', 'Starring Sakshi', 'Kevin & Sakshi', 'Coming soon to your hearts'];

/** The main invitation text. */
export const INVITE = {
  quote: ['“Two hearts found their way to each other,', 'and now begins a journey of… Forever.”'],
  host: 'Smt. Pragna Haresh Gala',
  /** “cordially invites [you | the two of you | you and your family] to grace …” — the bracket is highlighted */
  invitesBefore: 'cordially invites',
  invitesAfter: 'to grace the wedding ceremony of her son',
  /** by link: /one, /two (or the plain link), /family (see guest.ts) */
  invited: { one: 'you', two: 'the two of you', family: 'you and your family' },
  /** names shown in bold maroon wherever they appear (main card, Aavkaar) */
  highlight: ['Pragna Haresh Gala'],
  brideParents: 'Daughter of Mr. Ashwin Vasanji Satra & Mrs. Anita Ashwin Satra',
  groomParents: 'Son of Late Haresh Champshi Gala & Smt. Pragna Haresh Gala',
};

/** The couple in this side’s order, with each one’s parents line. */
export const NAMES =
  SIDE === 'bride'
    ? { first: COUPLE.bride, second: COUPLE.groom, firstParents: INVITE.brideParents, secondParents: INVITE.groomParents }
    : { first: COUPLE.groom, second: COUPLE.bride, firstParents: INVITE.groomParents, secondParents: INVITE.brideParents };

/** Small headings. */
export const WORDS = {
  /** small line above “The Venue” heading ('' = none) */
  venueEyebrow: '',
  venueTitle: 'The Wedding Venue',
  /** big word under “Counting every second until” */
  countdownTo: 'Forever',
};

/** The wedding day (Save the Date, main card). */
export const WEDDING_DATE = {
  /** the moment the countdown runs to (India time) */
  iso: '2027-02-16T16:30:00+05:30',
  weekday: 'Tuesday',
  day: 16,
  suffix: 'th',
  month: 'February',
  year: 2027,
  time: '4:30 pm onwards',
};

/** Wedding-day programme. */
export const WEDDING_DAY = [
  { icon: '🎺', name: 'Jaan nu Swagat', meaning: '', time: '4:30 pm' },
  { icon: '💞', name: 'Hastmelap', meaning: '', time: '5:15 pm' },
  { icon: '🍽️', name: 'Dinner', meaning: '', time: '5:30 pm' },
  { icon: '✨', name: 'Reception', meaning: '', time: '8 – 10 pm' },
];

/** The families who welcome the guests. */
export const WELCOME = {
  /** elders */
  complimentsTitle: 'With Best Compliments',
  /** left column */
  compliments: [
    'Matrushee Smt. Zaverben Champshi Gala',
    'Mrs. Purnima Jayesh Gala',
    'Mrs Geeta Mahesh Gala',
    'Smt. Chandan Deepak Savla',
  ],
  /** right column */
  complimentsRight: [
    'Matrushee Indira Mavji Baua',
    'Mr. Mayur Mavji Baua',
    'Mrs. Alpa Nilesh Nagda',
  ],
  complimentsClosing: '',
  /** brothers & sisters */
  loveTitle: 'With Love',
  loveLine: 'Don’t you dare forget to come to our brother’s wedding!',
  love: ['Aditi', 'Jugal', 'Hetika', 'Darshil', 'Jigna – Kokil', 'Bhavini – Nihar', 'Bhaumik – Shivani', 'Hetvi'],
  /** the little ones — ✏️ add the kids’ names here (the group stays hidden while the list is empty) */
  kidsTitle: 'With Lots of Mischief',
  kidsLine: 'Mama & Masi’s wedding — we’re ready to dance!',
  kids: [] as string[],
  presence: 'Your presence is the greatest gift',
};

/** The wedding venue. The map itself is the same as in the English invitation. */
export const VENUE = {
  ...PLACE,
  name: 'Celebration Lawn',
  area: 'Borivali (West), Mumbai',
  address: 'Link Road, below Mandapeshwar Metro Station, Ganpat Patil Nagar, Borivali (West), Mumbai – 400103',
  note: 'Valet parking available',
};

/** The home venue. */
export const HOME_VENUE = {
  ...HOME,
  name: 'Bharat Kunj',
  label: 'Our home · Haldi & Mehendi on the terrace, Samota at home',
  address: '14/A, Bharat Kunj, Shraddhanand Road, Vile Parle (East), Mumbai – 400057',
  landmark: 'Opposite Canara Bank',
};

/** The words on each photo. The photos and their order come from config.ts. */
const CAPTIONS: Record<string, string> = {
  '/photos/10.webp': 'Mountains & us',
  '/photos/5.webp': 'Forever starts here',
  '/photos/11.webp': 'My favourite stop',
  '/photos/6.webp': 'On top of the world',
  '/photos/12.webp': 'Love in the snow',
  '/photos/7.webp': 'Pizza, pasta & you',
  '/photos/8.webp': 'My missing piece',
  '/photos/9.webp': 'Lost in your eyes',
};
export const PHOTOS = PICTURES.map((p) => ({ ...p, caption: CAPTIONS[p.src] ?? p.caption }));

/** The closing thank you. */
export const THANK_YOU = 'Your love, blessings & presence mean the world to us. Thank you for being a part of our forever.';
