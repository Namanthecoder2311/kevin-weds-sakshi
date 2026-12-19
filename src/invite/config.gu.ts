// ─────────────────────────────────────────────────────────────
//  THE GUJARATI INVITATION: its own copy of all the words.
//  Changing anything here never changes the English (config.ts).
//  Used on the two-guest link only (see language.ts). Lines still in
//  English are waiting for their Gujarati words.
// ─────────────────────────────────────────────────────────────
import { COUPLE as ENGLISH_COUPLE, HOME_VENUE as HOME, PHOTOS as PICTURES, SIDE, VENUE as PLACE } from './config';

export const COUPLE = { ...ENGLISH_COUPLE, bride: 'સાક્ષી', groom: 'કેવિન' };

/** The three blessings at the top of the main card. */
export const INVOCATIONS = ['શ્રી વિશલ માતા નમઃ', 'શ્રી ગણેશાય નમઃ', 'શ્રી મહાવીરાય નમઃ'];

/** The blessings above the palace doors (left, centre, right). */
export const BLESSINGS = ['શ્રી વિશલ માતા નમઃ', 'શ્રી ગણેશાય નમઃ', 'શ્રી મહાવીરાય નમઃ'];

/** Movie-trailer title cards shown before the doors. */
export const TRAILER = ['કેવિન પ્રોડક્શન', 'પ્રેમની એક નવી કહાની…', 'જેમાં હીરો છે કેવિન… અને હિરોઈન છે સાક્ષી!', 'ટૂંક સમયમાં… તમારા દિલના પડદા પર!'];

/** The main invitation text. */
export const INVITE = {
  quote: ['“બે દિલ એકબીજાને મળી ગયાં,', 'અને હવે શરૂ થઈ રહી છે એક સફર… અનંત સાથની!”'],
  host: 'શ્રીમતી પ્રજ્ઞા હરેશ ગાલા',
  /** nothing here puts the host on a line of her own */
  invitesBefore: '',
  invitesAfter: 'તેમના સુપુત્ર',
  namePrefix: 'ચિ. ',
  closing: 'ના શુભ લગ્ન પ્રસંગે પધારી નવદંપતીને આશીર્વાદ આપવા હાર્દિક આમંત્રણ આપે છે.',
  /** one and family: their Gujarati has not been given yet, so those links show the English copy */
  invited: { one: 'you', two: 'આપ બંનેને,', family: 'you and your family' },
  highlight: ['પ્રજ્ઞા હરેશ ગાલા'],
  brideParents: 'શ્રી અશ્વિન વાસનજી સતરા તથા શ્રીમતી અનિતા અશ્વિન સતરા ની સુપુત્રી',
  groomParents: 'સ્વ. હરેશ ચાંપશી ગાલા તથા શ્રીમતી પ્રજ્ઞા હરેશ ગાલા ના સુપુત્ર',
};

/** The couple in this side’s order, with each one’s parents line.
 *  `both` is for the boarding pass, Thank You and lantern, which are still in English. */
export const NAMES =
  SIDE === 'bride'
    ? { first: COUPLE.bride, second: COUPLE.groom, both: 'Sakshi & Kevin', firstParents: INVITE.brideParents, secondParents: INVITE.groomParents }
    : { first: COUPLE.groom, second: COUPLE.bride, both: 'Kevin & Sakshi', firstParents: INVITE.groomParents, secondParents: INVITE.brideParents };

/** Small headings. */
export const WORDS = {
  /** small line above “The Venue” heading ('' = none) */
  venueEyebrow: '',
  venueTitle: 'શુભ લગ્ન સ્થળ',
  /** above the countdown */
  countdownTo: 'અમારા લગ્નના દિવસની… હવે બસ દરેક પળની રાહ છે!',
};

/** Buttons, labels and headings (what each one is for: see UI in config.ts). */
export const UI = {
  lang: 'gu' as 'en' | 'gu',
  digits: '૦૧૨૩૪૫૬૭૮૯',
  blessingMark: '',
  quotes: ['', ''],
  playTrailer: 'ટ્રેલર જુઓ!',
  /** Gujarati letters break apart on a curve, so the words stand under the button and only stars circle it */
  playRim: '✦ · ✦ · ✦ · ✦ · ✦ · ✦ · ✦ · ✦ · ',
  openInvitation: 'આમંત્રણ ખોલવા માટે સીલ પર ટૅપ કરો!',
  tapSeal: '',
  and: 'અને',
  weddingOf: 'શુભ લગ્ન',
  withFrame: '❤️',
  withCard: 'સાથે',
  withHeart: 'અને',
  scrollDown: 'નીચે સ્ક્રોલ કરો',
  scrollMore: 'નીચે સ્ક્રોલ કરો',
  saveEyebrow: '',
  saveTitle: 'તારીખ યાદ રાખજો… અમારો ખાસ દિવસ આવી રહ્યો છે!',
  heartTaps: ['દિલ પર ટૅપ કરો ♥', 'અજી એક વાર ♥', 'So much love! 💞'],
  dateTiles: ['વાર', 'તારીખ', 'મહિનો', 'વર્ષ'],
  week: ['રવિ', 'સોમ', 'મંગળ', 'બુધ', 'ગુરુ', 'શુક્ર', 'શનિ'],
  monthComma: ',',
  counting: '',
  countUnits: ['દિવસ', 'કલાક', 'મિનિટ', 'સેકન્ડ'],
  googleCalendar: 'ગૂગલ કૅલેન્ડર',
  appleCalendar: 'એપલ / આઉટલુક',
  weddingDay: 'લગ્નનો દિવસ',
  directions: 'રસ્તો જુઓ',
};

/** The wedding day (Save the Date, main card). */
export const WEDDING_DATE = {
  /** the moment the countdown runs to (India time) */
  iso: '2027-02-16T16:30:00+05:30',
  weekday: 'મંગળવાર',
  day: 16,
  suffix: '',
  month: 'ફેબ્રુઆરી',
  year: 2027,
  time: 'સાંજે ૪:૩૦ વાગ્યાથી',
};

/** Wedding-day programme. */
export const WEDDING_DAY = [
  { icon: '🎺', name: 'જાનનું સ્વાગત', meaning: '', time: 'બપોરે ૪:૩૦ કલાકે' },
  { icon: '💞', name: 'હસ્તમેળાપ', meaning: '', time: 'બપોરે ૫:૧૫ કલાકે' },
  { icon: '🍽️', name: 'પ્રીતિ ભોજન', meaning: '', time: 'સાંજે ૫:૩૦ કલાકે' },
  { icon: '✨', name: 'આશિષ સંધ્યા', meaning: '', time: 'સાંજે ૮:૦૦ થી ૧૦:૦૦ કલાકે' },
];

/** The families who welcome the guests. */
export const WELCOME = {
  /** elders */
  complimentsTitle: 'સ્વાગતનું સૌભાગ્ય ઝંખતા',
  /** left column */
  compliments: [
    'માતૃશ્રી ગ. સ્વ. ઝવેરબેન ચાંપશી ગાલા (ટોડા)',
    'અં.સૌ પૂર્ણિમા જયેશ ગાલા',
    'અં.સૌ ગીતા મહેશ ગાલા',
    'ચંદન દીપક સાવલા (દેશલપુર)',
  ],
  /** right column */
  complimentsRight: [
    'માતૃશ્રી ઈંદિરા માવજી બૌઆ (પ્રાગપુર)',
    'મયુર માવજી બૌઆ',
    'અં.સૌ અલ્પા નિલેશ નાગડા (ભીંસરા)',
  ],
  complimentsClosing: '',
  /** brothers & sisters */
  loveTitle: 'ખૂબ પ્રેમ સાથે',
  loveLine: 'અમારા ભાઈના લગ્નમાં આવવાનું ભૂલતા નહીં હોં!',
  love: ['Aditi', 'Jugal', 'Hetika', 'Darshil', 'Jigna – Kokil', 'Bhavini – Nihar', 'Bhaumik – Shivani', 'Hetvi'],
  /** the little ones — ✏️ add the kids’ names here (the group stays hidden while the list is empty) */
  kidsTitle: 'With Lots of Mischief',
  kidsLine: 'Mama & Masi’s wedding — we’re ready to dance!',
  kids: [] as string[],
  presence: 'સ્વીકાર માત્ર આશીર્વાદ',
};

/** The wedding venue. The map itself is the same as in the English invitation. */
export const VENUE = {
  ...PLACE,
  name: 'સેલિબ્રેશન લૉન',
  address: 'લિંક રોડ, મંડપેશ્વર મેટ્રો સ્ટેશનની નીચે, ગણપત પાટીલ નગર, બોરીવલી (પશ્ચિમ), મુંબઈ – ૪૦૦૧૦૩.',
  note: 'વેલેટ પાર્કિંગની સુવિધા રાખવામાં આવી છે.',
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
