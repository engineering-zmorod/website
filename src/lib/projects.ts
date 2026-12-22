// Every project photo from the client, in the order shown on the projects page.
// tags: area (haifa, nahariya, north, center, south) and `site` for photos taken during construction.
import type { ImageMetadata } from 'astro';
import pKiryatAta from '../assets/projects/kiryat-ata.jpg';
import pHaaliyaNahariya from '../assets/projects/haaliya-nahariya.jpg';
import pVitkinHaifa from '../assets/projects/vitkin-haifa.jpg';
import pMedicalBeerSheva from '../assets/projects/medical-beer-sheva.jpg';
import pMulArbel from '../assets/projects/mul-arbel.jpg';
import pFeichmanHaifa from '../assets/projects/feichman-haifa.jpg';
import pAhadHaamNahariya from '../assets/projects/ahad-haam-nahariya.jpg';
import pNofHagalil from '../assets/projects/nof-hagalil.jpg';
import pGaleiYam from '../assets/projects/galei-yam.jpg';
import pShmayaHerzliya from '../assets/projects/shmaya-herzliya.jpg';
import pNaomiShemerHaifa from '../assets/projects/naomi-shemer-haifa.jpg';
import pAlzheimerBeerSheva from '../assets/projects/alzheimer-beer-sheva.jpg';
import pOrYam from '../assets/projects/or-yam.jpg';
import pKiryatSeferHaifa from '../assets/projects/kiryat-sefer-haifa.jpg';
import pGreenParkAkko from '../assets/projects/green-park-akko.jpg';
import pGivatZemerHaifa from '../assets/projects/givat-zemer-haifa.jpg';
import pEhudHaifa from '../assets/projects/ehud-haifa.jpg';
import pHarofeHaifa from '../assets/projects/harofe-haifa.jpg';
import pSzoldNahariya from '../assets/projects/szold-nahariya.jpg';
import pBeilisHaifa from '../assets/projects/beilis-haifa.jpg';
import pHaganimHaifa from '../assets/projects/haganim-haifa.jpg';
import pRemezNahariya from '../assets/projects/remez-nahariya.jpg';
import pAfula from '../assets/projects/afula.jpg';
import pSmolenskinHaifa from '../assets/projects/smolenskin-haifa.jpg';
import pMoriyaHaifa from '../assets/projects/moriya-haifa.jpg';
import pHodHasharon from '../assets/projects/hod-hasharon.jpg';
import pPinskerHaifa from '../assets/projects/pinsker-haifa.jpg';
import pYitzhakShamirAfula from '../assets/projects/yitzhak-shamir-afula.jpg';
import pNofeiMonfort from '../assets/projects/nofei-monfort.jpg';

export interface Project {
  img: ImageMetadata;
  name: string;
  place?: string;
  tags: string;
}

export const projects: Project[] = [
  { img: pKiryatAta, name: 'שכונת מגורים', place: 'קרית אתא', tags: 'north' },
  { img: pHaaliyaNahariya, name: 'העליה', place: 'נהריה', tags: 'nahariya' },
  { img: pVitkinHaifa, name: 'ויתקין', place: 'חיפה', tags: 'haifa' },
  { img: pMedicalBeerSheva, name: 'מרכז רפואי', place: 'באר שבע', tags: 'south' },
  { img: pMulArbel, name: 'מול ארבל', place: 'נוף הגליל', tags: 'north' },
  { img: pFeichmanHaifa, name: 'פייכמן', place: 'חיפה', tags: 'haifa' },
  { img: pAhadHaamNahariya, name: 'אחד העם', place: 'נהריה', tags: 'nahariya' },
  { img: pNofHagalil, name: 'נוף הגליל', tags: 'north site' },
  { img: pGaleiYam, name: 'גלי ים', place: 'קרית ים', tags: 'north site' },
  { img: pShmayaHerzliya, name: 'שמעיה', place: 'הרצליה', tags: 'center' },
  { img: pNaomiShemerHaifa, name: 'נעמי שמר', place: 'חיפה', tags: 'haifa' },
  { img: pAlzheimerBeerSheva, name: 'מרכז רפואי אלצהיימר', place: 'באר שבע', tags: 'south' },
  { img: pOrYam, name: 'אור ים', place: 'אור עקיבא', tags: 'center site' },
  { img: pKiryatSeferHaifa, name: 'קרית ספר', place: 'חיפה', tags: 'haifa site' },
  { img: pGreenParkAkko, name: 'גרין פארק', place: 'עכו', tags: 'north site' },
  { img: pGivatZemerHaifa, name: 'גבעת זמר', place: 'חיפה', tags: 'haifa' },
  { img: pEhudHaifa, name: 'אהוד', place: 'חיפה', tags: 'haifa' },
  { img: pHarofeHaifa, name: 'הרופא', place: 'חיפה', tags: 'haifa' },
  { img: pSzoldNahariya, name: 'סולד', place: 'נהריה', tags: 'nahariya' },
  { img: pBeilisHaifa, name: 'בייליס', place: 'חיפה', tags: 'haifa' },
  { img: pHaganimHaifa, name: 'הגנים', place: 'חיפה', tags: 'haifa' },
  { img: pRemezNahariya, name: 'רמז', place: 'נהריה', tags: 'nahariya' },
  { img: pAfula, name: 'עפולה', tags: 'north site' },
  { img: pSmolenskinHaifa, name: 'סמולנסקין', place: 'חיפה', tags: 'haifa' },
  { img: pMoriyaHaifa, name: 'מוריה', place: 'חיפה', tags: 'haifa' },
  { img: pHodHasharon, name: 'הוד השרון', tags: 'center' },
  { img: pPinskerHaifa, name: 'פינסקר', place: 'חיפה', tags: 'haifa' },
  { img: pYitzhakShamirAfula, name: 'יצחק שמיר', place: 'עפולה', tags: 'north' },
  { img: pNofeiMonfort, name: 'נופי מונפורט', tags: 'site' },
];

// The four on the homepage
const home = [pKiryatAta, pOrYam, pVitkinHaifa, pMedicalBeerSheva];
export const homeProjects = home.map((img) => projects.find((p) => p.img === img)!);

export const areas = [
  { key: 'all', label: 'הכול' },
  { key: 'haifa', label: 'חיפה' },
  { key: 'nahariya', label: 'נהריה' },
  { key: 'north', label: 'עוד בצפון' },
  { key: 'center', label: 'המרכז והשרון' },
  { key: 'south', label: 'באר שבע' },
  { key: 'site', label: 'מהשטח, בזמן הבנייה' },
];
export const countIn = (key: string) => (key === 'all' ? projects : projects.filter((p) => p.tags.split(' ').includes(key))).length;
