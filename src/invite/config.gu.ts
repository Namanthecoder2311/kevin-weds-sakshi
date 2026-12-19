// ─────────────────────────────────────────────────────────────
//  THE GUJARATI INVITATION: its own copy of all the words.
//  Changing anything here never changes the English (config.ts).
//  Everything a guest can see has to be in Gujarati here.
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
  /** no host line: the guests are named in the closing line instead */
  host: '',
  invitesBefore: '',
  invitesAfter: '',
  namePrefix: 'ચિ. ',
  /** before and after the highlighted guests */
  closing: ['ના શુભ લગ્ન પ્રસંગે', 'પધારી નવદંપતીને આશીર્વાદ આપવા હાર્દિક આમંત્રણ આપે છે.'],
  /** by link: /one, /two (and the plain link), /family */
  invited: { one: 'આપશ્રી', two: 'આપશ્રી / બે જણ', family: 'સહકુટુંબ' },
  highlight: ['પ્રજ્ઞા હરેશ ગાલા'],
  brideParents: 'શ્રી અશ્વિન વાસનજી સતરા તથા શ્રીમતી અનિતા અશ્વિન સતરા ની સુપુત્રી',
  groomParents: 'સ્વ. હરેશ ચાંપશી ગાલા તથા શ્રીમતી પ્રજ્ઞા હરેશ ગાલા ના સુપુત્ર',
};

/** The couple in this side’s order, with each one’s parents line.
 *  `both` is for the boarding pass, `signed` for the Thank You card. */
export const NAMES =
  SIDE === 'bride'
    ? { first: COUPLE.bride, second: COUPLE.groom, both: 'સાક્ષી અને કેવિન', signed: 'સાક્ષી ❤️ કેવિન', firstParents: INVITE.brideParents, secondParents: INVITE.groomParents }
    : { first: COUPLE.groom, second: COUPLE.bride, both: 'કેવિન અને સાક્ષી', signed: 'કેવિન ❤️ સાક્ષી', firstParents: INVITE.groomParents, secondParents: INVITE.brideParents };

/** Small headings. */
export const WORDS = {
  /** small line above “The Venue” heading ('' = none) */
  venueEyebrow: '',
  venueTitle: 'શુભ લગ્ન સ્થળ',
  /** above the countdown */
  countdownTo: 'અમારા લગ્નના દિવસની…',
  /** under it */
  countdownAfter: 'હવે બસ દરેક પળની રાહ છે!',
};

/** Buttons, labels and headings (what each one is for: see UI in config.ts). */
export const UI = {
  lang: 'gu' as 'en' | 'gu',
  digits: '૦૧૨૩૪૫૬૭૮૯',
  blessingMark: '',
  quotes: ['', ''],
  playTrailer: 'ટ્રેલર જુઓ!',
  /** one round of the circle, letter by letter (each with its vowel signs): browsers break Gujarati apart on a curve */
  playRim: Array<string[]>(4).fill(['ટ્રે', 'લ', 'ર', ' ', 'જુ', 'ઓ', '!', ' ', '✦', ' ']).flat() as string | string[],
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
  heartTaps: ['દિલ પર ટૅપ કરો ♥', 'અજી એક વાર ♥', 'ખૂબ ખૂબ પ્રેમ! 💞'],
  dateTiles: ['વાર', 'તારીખ', 'મહિનો', 'વર્ષ'],
  week: ['રવિ', 'સોમ', 'મંગળ', 'બુધ', 'ગુરુ', 'શુક્ર', 'શનિ'],
  monthComma: ',',
  counting: '',
  countUnits: ['દિવસ', 'કલાક', 'મિનિટ', 'સેકન્ડ'],
  googleCalendar: 'ગૂગલ કૅલેન્ડર',
  appleCalendar: 'એપલ / આઉટલુક',
  weddingDay: 'લગ્નના પ્રસંગો',
  directions: 'રસ્તો જુઓ',
  loadingMap: 'નકશો ખૂલી રહ્યો છે…',
  skipIntro: 'આગળ વધો',
  nowPlaying: 'હાલ વાગી રહ્યું છે',
  songTitle: 'વેળા મિલનની',
  dayIsHere: 'એ શુભ દિવસ આવી ગયો',
  justMarried: 'શુભ લગ્ન! 💍',
  speciallyFor: 'ખાસ આપના માટે',
  dear: (name: string) => `પ્રિય ${name},`,
  /** no heading: the thanks are in the text itself */
  thankYou: '',
  calendarTitle: 'કેવિન અને સાક્ષીના શુભ લગ્ન',
  calendarNote: 'જાનનું સ્વાગત ૪:૩૦ કલાકે. સતરા અને ગાલા પરિવાર તરફથી પ્રેમ સાથે.',
  tabTitle: 'કેવિન અને સાક્ષીના શુભ લગ્ન',
  aria: {
    ganesh: 'શ્રી ગણેશ',
    heart: 'કેવિન અને સાક્ષી: દિલ પર ટૅપ કરો',
    map: 'નકશો:',
    weddingMap: 'લગ્ન',
    logo: 'સાક્ષી અને કેવિનનો લોગો',
    seal: 'સાક્ષી અને કેવિનનું સીલ',
    painting: 'મહેલની અગાશી પર કેવિન અને સાક્ષી',
    playMusic: 'સંગીત ચાલુ કરો',
    pauseMusic: 'સંગીત બંધ કરો',
    viewPhoto: 'ફોટો મોટો જુઓ',
    showPhoto: 'ફોટો જુઓ',
    goToPhoto: 'ફોટો',
    previousPhoto: 'પાછલો ફોટો',
    nextPhoto: 'આગળનો ફોટો',
    close: 'બંધ કરો',
  },
};

/** The photo section. */
export const MOMENTS = {
  eyebrow: '',
  title: 'અમારી યાદગાર પળો',
  sub: 'અમારી યાદો જુઓ, ફોટો જોવા માટે તેના પર સ્વાઇપ કરો',
};

/** The honeymoon fund: heading, boarding pass, button and its little joke. */
export const FUND = {
  eyebrow: 'ભેટ અને આશીર્વાદ',
  title: 'અમારા હનીમૂન માટે ભેટ',
  sub: 'મિસ્ટર અને મિસિસ બનીને અમારી નવી સફરની શરૂઆતમાં સાથ આપજો!',
  airline: 'એસકે એરવેઝ',
  pass: 'બોર્ડિંગ પાસ',
  from: 'મુંબઈ',
  fromNote: 'અહીંથી',
  toNote: 'સપનાંની દુનિયા 🌴',
  passengers: 'મુસાફરો',
  flight: ['ફ્લાઇટ', 'એસકે ૧૬૦૨'],
  seat: ['સીટ', 'સાથે સાથે'],
  gate: ['ગેટ', 'જીવનભર'],
  travelClass: ['ક્લાસ', 'પહેલો પ્રેમ'],
  stamp: ['માત્ર આશીર્વાદ', 'કોઈ ભેટ નહીં'],
  pay: 'UPI દ્વારા પેમેન્ટ કરો',
  again: 'ફરી પ્રયત્ન કરો 😏',
  opening: 'તમારી UPI ઍપ ખૂલી રહી છે…',
  declined: 'પેમેન્ટ નામંજૂર 😌',
  popupTitle: 'આપની ઉપસ્થિતિ એજ સર્વશ્રેષ્ઠ ઉપહાર',
  popupText: 'અમારી નવી સફરની શરૂઆતમાં તમારો પ્રેમ અને તમારી હાજરી એ જ અમારા માટે સાચી ભેટ છે. તમારો UPI પિન સાચવીને રાખજો 😉',
  popupButton: 'સારું, ભલે ❤️',
};

/** The wish lanterns at the very end. */
export const LANTERN = {
  release: 'ઈચ્છાનો ફાનસ ઉડાડો',
  releaseAgain: 'ઈચ્છાનો ફાનસ ઉડાડો',
  onTheWay: 'તમારા આશીર્વાદ કેવિન અને સાક્ષી સુધી પહોંચી રહ્યા છે',
  from: (guest: string) => (guest ? `${guest} તરફથી` : 'પ્રેમ સાથે'),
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
  love: ['અદિતિ', 'જુગલ', 'હેતિકા', 'દર્શિલ', 'જીગના – કોકિલ', 'ભાવિની – નિહાર', 'ભૌમિક – શિવાની', 'હેત્વી'],
  /** the little ones — ✏️ add the kids’ names here (the group stays hidden while the list is empty) */
  kidsTitle: 'With Lots of Mischief',
  kidsLine: 'Mama & Masi’s wedding — we’re ready to dance!',
  kids: [] as string[],
  presence: 'સ્વીકાર માત્ર આશીર્વાદ',
};

/** The wedding venue. The map itself is the same as in the English invitation. */
export const VENUE = {
  ...PLACE,
  embedUrl: PLACE.embedUrl.replace('hl=en', 'hl=gu'),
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
  '/photos/10.webp': 'પહાડો અને અમે',
  '/photos/5.webp': 'જન્મોજનમનો સાથ',
  '/photos/11.webp': 'મારું મનપસંદ સ્થળ',
  '/photos/6.webp': 'દુનિયાની ટોચ પર',
  '/photos/12.webp': 'બરફમાં ખીલ્યો પ્રેમ',
  '/photos/7.webp': 'પિઝા, પાસ્તા અને તું',
  '/photos/8.webp': 'તારા વિના અધૂરું',
  '/photos/9.webp': 'તારી આંખોની દુનિયા',
};
export const PHOTOS = PICTURES.map((p) => ({ ...p, caption: CAPTIONS[p.src] ?? p.caption }));

/** The closing thank you. */
export const THANK_YOU = 'તમારા પ્રેમ, આશીર્વાદ અને હાજરી અમારા માટે ખૂબ જ કિંમતી છે. અમારી આ નવી સફરનો ભાગ બનવા બદલ દિલથી આભાર!';
