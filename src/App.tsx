import { useState, useCallback, useRef, useEffect } from 'react';

// ============ TYPES ============
type Lang = 'de' | 'ar';

interface MenuItem {
  code: string;
  de: string;
  ar: string;
  price: string;
  desc_de?: string;
  desc_ar?: string;
}

interface MenuSection {
  id: string;
  icon: string;
  title_de: string;
  title_ar: string;
  items: MenuItem[];
}

// ============ MENU DATA ============
const menuSections: MenuSection[] = [
  {
    id: 'shisha',
    icon: '💨',
    title_de: 'SHISHA',
    title_ar: 'شيشة',
    items: [
      { code: '42', de: 'Traube, Minze', ar: 'عنب ونعناع', price: '15,00€' },
      { code: '43', de: 'Zitrone, Minze', ar: 'ليمون ونعناع', price: '15,00€' },
      { code: '44', de: 'Cold Melon', ar: 'بطيخ بارد', price: '15,00€' },
      { code: '45', de: 'Cold Peach', ar: 'خوخ بارد', price: '15,00€' },
      { code: '46', de: 'Doppelapfel', ar: 'تفاحتين', price: '15,00€' },
      { code: '47', de: 'Love 66', ar: 'لوف 66', price: '15,00€' },
      { code: '48', de: 'Okolom', ar: 'اوكولوم', price: '15,00€' },
      { code: '49', de: 'Lemon-Chill', ar: 'ليمون تشيل', price: '15,00€' },
      { code: '50', de: 'Nara Mix', ar: 'نارا مكس', price: '15,00€' },
      { code: '51', de: 'Kopfwechsel', ar: 'تغيير رأس', price: '6,00€' },
      { code: '100', de: 'Fruchkopf', ar: 'رأس فواكه', price: '30,00€' },
    ],
  },
  {
    id: 'milchshake',
    icon: '🥤',
    title_de: 'MILCHSHAKE',
    title_ar: 'ميلك شيك',
    items: [
      { code: '01A', de: 'Milchshake Schokolade', ar: 'ميلك شيك شوكولا', price: '7,50€' },
      { code: '02A', de: 'Milchshake Erdbeer', ar: 'ميلك شيك فريز', price: '7,50€' },
      { code: '03A', de: 'Milchshake Vanille', ar: 'ميلك شيك فانيليا', price: '7,50€' },
      { code: '04A', de: 'Milchshake Oreo', ar: 'ميلك شيك اوريو', price: '7,50€' },
    ],
  },
  {
    id: 'arabischer-cocktail',
    icon: '🍹',
    title_de: 'ARABISCHER COCKTAIL',
    title_ar: 'كوكتيل عربي',
    items: [
      { code: '05A', de: 'Arabischer Cocktail Mit Fruchtstücken', ar: 'امبراطور فواكه (كوكتيل شقف)', price: '10,00€' },
      { code: '06A', de: 'Arabischer Cocktail Mit Avocado & arabischer Pudding', ar: 'امبراطور افوكادو قشطة', price: '10,00€' },
      { code: '07A', de: 'Arabischer Cocktail Mit Schokolade & Obst Stücke', ar: 'امبراطور شوكولا', price: '10,00€' },
      { code: '08A', de: 'Arabischer Cocktail Mit Banane & Milch', ar: 'امبراطور موز و حليب', price: '10,00€' },
    ],
  },
  {
    id: 'frisch-saft',
    icon: '🍊',
    title_de: 'FRISCH GEPRESSTER SAFT',
    title_ar: 'عصائر طازجة',
    items: [
      { code: '09A', de: 'Orange', ar: 'عصير برتقاله', price: '7,00€' },
      { code: '10A', de: 'Mango', ar: 'عصير مانجو', price: '7,00€' },
      { code: '11A', de: 'Erdbeer', ar: 'عصير فريز', price: '7,00€' },
      { code: '12A', de: 'Ananas', ar: 'عصير اناناس', price: '7,00€' },
      { code: '13A', de: 'Mix', ar: 'فواكه مشكلة', price: '7,50€' },
      { code: '14A', de: 'Banane & Milch', ar: 'موز و حليب', price: '7,00€' },
      { code: '15A', de: 'Banane, Erdbeer & Milch', ar: 'موز و حليب وفريز', price: '7,50€' },
      { code: '16A', de: 'Polo', ar: 'عصير بولو', price: '7,00€' },
      { code: '17A', de: 'Zitrone & Kiwi', ar: 'ليمون وكيوي', price: '7,00€' },
      { code: '18A', de: 'Ananas & Kiwi', ar: 'اناناس وكيوي', price: '7,00€' },
      { code: '19A', de: 'Avocado', ar: 'عصير افوكادو', price: '8,00€' },
    ],
  },
  {
    id: 'obst-salat',
    icon: '🍓',
    title_de: 'OBST SALAT',
    title_ar: 'سلطة فواكه',
    items: [
      { code: '20A', de: 'Obst Salat mit Nutella', ar: 'سلطة فواكه نوتيلا', price: '10,00€' },
      { code: '21A', de: 'Obst Salat mit Crunch Schokolade', ar: 'سلطة فواكه كرانشي شوكولا بيضاء', price: '10,00€' },
    ],
  },
  {
    id: 'saft',
    icon: '🧃',
    title_de: 'SAFT',
    title_ar: 'عصير',
    items: [
      { code: '01', de: 'KIBA 0,3L', ar: 'كيبا 0,3L', price: '4,00€' },
      { code: '02', de: 'Orange 0,3L', ar: 'برتقال 0,3L', price: '4,00€' },
      { code: '03', de: 'Kirsche 0,3L', ar: 'كرز 0,3L', price: '4,00€' },
      { code: '04', de: 'Banane 0,3L', ar: 'موز 0,3L', price: '4,00€' },
      { code: '05', de: 'Ananas 0,3L', ar: 'اناناس 0,3L', price: '4,00€' },
      { code: '06', de: 'Maraquja 0,3L', ar: 'ماراكويا 0,3L', price: '4,00€' },
    ],
  },
  {
    id: 'getranke',
    icon: '🥂',
    title_de: 'GETRÄNKE',
    title_ar: 'مشروبات',
    items: [
      { code: '07', de: 'Wasser 0,2L', ar: 'ماء 0,2L', price: '2,50€' },
      { code: '08', de: 'Mineralwasser 0,2L', ar: 'مياه معدنية 0,2L', price: '2,50€' },
      { code: '09', de: 'Cola 0,2L', ar: 'كولا 0,2L', price: '3,00€' },
      { code: '10', de: 'Fanta 0,2L', ar: 'فانتا 0,2L', price: '3,00€' },
      { code: '11', de: 'Sprite 0,2L', ar: 'سبرايت 0,2L', price: '3,00€' },
      { code: '12', de: 'Red Bull 0,25L', ar: 'ريد بول 0,25L', price: '3,50€' },
      { code: '13', de: 'Moloko 0,25L', ar: 'مولوكو 0,25L', price: '3,50€' },
      { code: '14', de: 'Mojito 0,3L', ar: 'موهيتو 0,3L', price: '5,00€' },
      { code: '15', de: 'Bitter Lemon 0,2L', ar: 'بيتر ليمون 0,2L', price: '3,00€' },
      { code: '16', de: 'Ginger Ale 0,2L', ar: 'جنجر آل 0,2L', price: '3,00€' },
    ],
  },
  {
    id: 'verschiedenes',
    icon: '🍽️',
    title_de: 'VERSCHIEDENES',
    title_ar: 'أطباق متنوعة',
    items: [
      { code: '22', de: 'Obstteller', ar: 'طبق فواكه', price: '12,00€' },
      { code: '23', de: 'Arabisch, Eisteller', ar: 'طبق آيس كريم عربي', price: '6,00€' },
      { code: '24', de: 'Vielzahl von Eis', ar: 'تشكيلة آيس كريم', price: '4,00€' },
      { code: '25', de: 'Obst, Salat Teller', ar: 'طبق سلطة فواكه', price: '10,00€' },
      { code: '26', de: 'Gemischte Nüsse', ar: 'مكسرات مشكلة', price: '5,00€' },
    ],
  },
  {
    id: 'bier',
    icon: '🍺',
    title_de: 'BIER',
    title_ar: 'بيرة',
    items: [
      { code: '19', de: 'Krombacher 0,33L', ar: 'كرومباخر 0,33L', price: '3,50€' },
      { code: '20', de: 'Radler 0,33L', ar: 'رادلر 0,33L', price: '3,50€' },
      { code: '21', de: 'Heineken 0,33L', ar: 'هاينكن 0,33L', price: '4,00€' },
      { code: '21B', de: 'Desperados 0,33L', ar: 'ديسبرادوس 0,33L', price: '4,00€' },
    ],
  },
  {
    id: 'shake',
    icon: '🍦',
    title_de: 'SHAKE',
    title_ar: 'شيك',
    items: [
      { code: '28', de: 'Erdbeershake', ar: 'شيك فراولة', price: '7,50€' },
      { code: '29', de: 'Vanilleshake', ar: 'شيك فانيليا', price: '7,50€' },
      { code: '30', de: 'Banane Shake', ar: 'شيك موز', price: '7,50€' },
      { code: '31', de: 'Nutella Shake', ar: 'شيك نوتيلا', price: '7,50€' },
    ],
  },
  {
    id: 'espresso-tee',
    icon: '☕',
    title_de: 'ESPRESSO & TEE',
    title_ar: 'قهوة وشاي',
    items: [
      { code: '34', de: 'Schwarztee', ar: 'شاي أسود', price: '2,00€' },
      { code: '35', de: 'Kamillentee', ar: 'شاي بابونج', price: '3,00€' },
      { code: '36', de: 'Kaffee', ar: 'قهوة', price: '2,50€' },
      { code: '37', de: 'Cappuccino', ar: 'كابتشينو', price: '4,00€' },
      { code: '38', de: 'Heiße Kakao', ar: 'كاكاو ساخن', price: '3,00€' },
      { code: '39', de: 'Latte Macchiato', ar: 'لاتيه ماكياتو', price: '4,00€' },
      { code: '40', de: 'Türkisch Mokka', ar: 'قهوة تركية', price: '3,00€' },
      { code: '41', de: 'Espresso', ar: 'اسبريسو', price: '2,00€' },
    ],
  },
  {
    id: 'alcohol',
    icon: '🥃',
    title_de: 'ALKOHOL GETRÄNKE',
    title_ar: 'مشروبات كحولية',
    items: [
      { code: '52', de: 'Whisky Cola', ar: 'ويسكي كولا', price: '6,00€' },
      { code: '53', de: 'Wodka Red Bull', ar: 'فودكا ريد بول', price: '6,00€' },
      { code: '54', de: 'Jack Daniels', ar: 'جاك دانيلز', price: '8,00€' },
      { code: '55', de: 'Absolut Wodka', ar: 'ابسولوت فودكا', price: '8,00€' },
      { code: '56', de: 'Yeni Raki', ar: 'عرق يني راكي', price: '8,00€' },
      { code: '57', de: 'Chivas', ar: 'شيفاز', price: '9,00€' },
      { code: '58', de: 'Weißwein', ar: 'نبيذ أبيض', price: '6,00€' },
      { code: '59', de: 'Rotwein', ar: 'نبيذ أحمر', price: '6,00€' },
    ],
  },
  {
    id: 'cocktails-alcohol',
    icon: '🍸',
    title_de: 'COCKTAILS MIT ALKOHOL',
    title_ar: 'كوكتيلات كحولية',
    items: [
      { code: '60', de: 'Sex on the Beach', ar: 'سكس أون ذا بيتش', price: '10,00€', desc_de: 'Vodka & Orangensaft & Cassissee & Weißer Rum & Limettensaft', desc_ar: 'فودكا وعصير برتقال وكاسيس وروم أبيض وعصير ليمون' },
      { code: '61', de: 'Solero', ar: 'سوليرو', price: '10,00€', desc_de: 'Maracujasaft & Orangensaft & Limettensaft & Vanillesirup', desc_ar: 'عصير ماراكويا وبرتقال وليمون وشراب الفانيليا' },
      { code: '62', de: 'Zombie', ar: 'زومبي', price: '10,00€', desc_de: 'Weißer Rum & Brauner Rum & Maracujasaft & Limettensaft & Cassissee', desc_ar: 'روم أبيض وروم بني وعصير ماراكويا وليمون وكاسيس' },
      { code: '63', de: 'Nara Mix', ar: 'نارا مكس', price: '10,00€', desc_de: 'Vodka & Blue Curaçao & Kiwisirup & Zitronensaft & Ananassaft', desc_ar: 'فودكا وبلو كوراساو وشراب الكيوي وعصير ليمون واناناس' },
      { code: '64', de: 'Caipirinha', ar: 'كايبيرينا', price: '10,00€', desc_de: 'Limettensaft & Braunerzucker & Pitu & Mineralwasser & Limetten', desc_ar: 'عصير ليمون وسكر بني وبيتو ومياه معدنية وليمون' },
      { code: '65', de: 'Mojito – Coconut Kiss', ar: 'موهيتو - كوكونت كيس', price: '10,00€', desc_de: 'Limettensaft & Limetten & Frische Minze & Vodka & Ginger Ale', desc_ar: 'عصير ليمون وليمون ونعناع طازج وفودكا وجنجر آل' },
      { code: '66', de: 'Long Island Ice Tea', ar: 'لونغ آيلاند آيس تي', price: '10,00€', desc_de: 'Vodka & Weißer Rum & Tequila & Gin & Limettensaft & Cola', desc_ar: 'فودكا وروم أبيض وتكيلا وجن وعصير ليمون وكولا' },
      { code: '67', de: 'Swimmingpool', ar: 'سويمينغ بول', price: '10,00€', desc_de: 'Sahne & Vodka & Kokossirup & Ananassaft & Blue Curaçao', desc_ar: 'كريمة وفودكا وشراب جوز الهند وعصير اناناس وبلو كوراساو' },
    ],
  },
  {
    id: 'cocktails-ohne',
    icon: '🧊',
    title_de: 'COCKTAILS OHNE ALKOHOL',
    title_ar: 'كوكتيلات بدون كحول',
    items: [
      { code: '70', de: 'Coconut Kiss', ar: 'كوكونت كيس', price: '8,00€', desc_de: 'Ananassaft & Kokossirup & Sahne & Kirschsaft', desc_ar: 'عصير اناناس وشراب جوز الهند وكريمة وعصير كرز' },
      { code: '71', de: 'Solero', ar: 'سوليرو', price: '8,00€', desc_de: 'Maracujasaft & Orangensaft & Limettensaft & Vanillesirup', desc_ar: 'عصير ماراكويا وبرتقال وليمون وشراب الفانيليا' },
      { code: '72', de: 'Sunshine', ar: 'صن شاين', price: '8,00€', desc_de: 'Ananassaft & Orangensaft & Maracujasaft & Limettensaft', desc_ar: 'عصير اناناس وبرتقال وماراكويا وليمون' },
      { code: '73', de: 'Ipanema', ar: 'ايبانيما', price: '8,00€', desc_de: 'Limettensaft & Frische Limette & Braunerzucker & Maracujasaft & Ginger Ale', desc_ar: 'عصير ليمون وليمون طازج وسكر بني وعصير ماراكويا وجنجر آل' },
      { code: '74', de: 'Virgin Swimmingpool', ar: 'فيرجن سويمينغ بول', price: '8,00€', desc_de: 'Sahne & Ananassaft & Kokossirup & Blue Curaçao', desc_ar: 'كريمة وعصير اناناس وشراب جوز الهند وبلو كوراساو' },
      { code: '75', de: 'Caipirinha', ar: 'كايبيرينا', price: '8,00€', desc_de: 'Limettensaft & Brauner Zucker & Mineralwasser & Limetten', desc_ar: 'عصير ليمون وسكر بني ومياه معدنية وليمون' },
    ],
  },
  {
    id: 'shots',
    icon: '🔥',
    title_de: 'SHOTS',
    title_ar: 'شوتس',
    items: [
      { code: '76', de: 'Tequila Silver', ar: 'تكيلا سيلفر', price: '3,00€' },
      { code: '77', de: 'Jägermeister', ar: 'ياغرمايستر', price: '3,00€' },
      { code: '78', de: 'Wodka', ar: 'فودكا', price: '3,00€' },
      { code: '79', de: 'Whiskey', ar: 'ويسكي', price: '3,00€' },
    ],
  },
  {
    id: 'snacks',
    icon: '🍽️',
    title_de: 'SNACKS',
    title_ar: 'وجبات خفيفة',
    items: [
      { code: '80', de: 'Türkisch Toast', ar: 'توست تركي', price: '5,00€' },
      { code: '81', de: 'Nachos', ar: 'ناتشوز', price: '4,00€' },
    ],
  },
];

// ============ TRANSLATIONS ============
const translations = {
  de: {
    welcome: 'Herzlich Willkommen',
    subtitle: 'Genießen Sie das beste Shisha-Erlebnis in Herne',
    menu: 'Speisekarte',
    contact: 'Kontakt',
    events: 'Events & Reservierungen',
    langToggle: 'العربية',
    eventsText: 'Ihr sucht eine Lokation für eure Geburtstage, Hochzeiten, Verlobungen oder anderen Events? Dann seid ihr bei uns genau richtig, denn wir vermieten auch für schöne Anlässe.',
    eventsSubtext: 'Bei weiteren Infos oder Beschwerden könnt ihr uns gerne kontaktieren.',
    eventsTeam: 'Euer Nara Shisha Bar Team',
    address: 'Adresse',
    phone: 'Telefon',
    email: 'E-Mail',
    followUs: 'Folge uns',
    rights: 'Alle Rechte vorbehalten',
    navHome: 'Home',
    navMenu: 'Menü',
    navEvents: 'Events',
    navContact: 'Kontakt',
    callNow: 'Anrufen',
    items: 'Artikel',
  },
  ar: {
    welcome: 'أهلاً وسهلاً بكم',
    subtitle: 'استمتعوا بأفضل تجربة شيشة في هيرنه',
    menu: 'قائمة الطعام',
    contact: 'اتصل بنا',
    events: 'حجوزات ومناسبات',
    langToggle: 'Deutsch',
    eventsText: 'يوجد لدينا صالة لاستقبال كافة حفلاتكم ومناسباتكم وأعياد الميلاد. نحن نؤجر أيضاً للمناسبات الجميلة.',
    eventsSubtext: 'للمزيد من المعلومات أو الاستفسارات لا تترددوا بالتواصل معنا.',
    eventsTeam: 'فريق نارا شيشا بار',
    address: 'العنوان',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    followUs: 'تابعنا',
    rights: 'جميع الحقوق محفوظة',
    navHome: 'الرئيسية',
    navMenu: 'المنيو',
    navEvents: 'فعاليات',
    navContact: 'اتصل',
    callNow: 'اتصل الآن',
    items: 'صنف',
  },
};

// ============ SVG ICONS ============
const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
);

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/></svg>
);

const ChevronDownIcon = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 24 24" className={`w-5 h-5 fill-none stroke-current transition-transform duration-300 ${open ? 'rotate-180' : ''}`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
);

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>
);

const MenuIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
);

// ============ ACCORDION COMPONENT ============
function AccordionSection({ section, lang, isOpen, onToggle }: {
  section: MenuSection;
  lang: Lang;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const t = translations[lang];

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen, lang]);

  const sectionTitle = lang === 'de' ? section.title_de : section.title_ar;

  return (
    <div className="mb-3">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-zinc-900/90 via-zinc-800/80 to-zinc-900/90 border border-amber-900/30 hover:border-amber-700/50 transition-all duration-300 active:scale-[0.98] group"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{section.icon}</span>
          <span className="text-amber-400 font-bold text-base tracking-wide">
            {sectionTitle}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-amber-600/50 text-xs hidden sm:block">
            {section.items.length} {t.items}
          </span>
          <div className="text-amber-400 group-hover:text-amber-300 transition-colors">
            <ChevronDownIcon open={isOpen} />
          </div>
        </div>
      </button>

      <div
        className="accordion-content"
        style={{ maxHeight: height, opacity: isOpen ? 1 : 0 }}
      >
        <div ref={contentRef} className="pt-2 pb-1">
          {section.items.map((item, idx) => {
            const itemName = lang === 'de' ? item.de : item.ar;
            const itemDesc = lang === 'de' ? item.desc_de : item.desc_ar;

            return (
              <div
                key={item.code}
                className={`flex flex-col p-3 mx-1 rounded-lg transition-colors ${
                  idx % 2 === 0 ? 'bg-zinc-900/40' : 'bg-transparent'
                } hover:bg-amber-900/10`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 flex-1 min-w-0">
                    <span className="text-amber-700/60 text-xs font-mono mt-1 shrink-0 w-8 text-center">
                      {item.code}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-white/90 text-sm font-medium leading-tight">
                        {itemName}
                      </p>
                      {itemDesc && (
                        <p className="text-zinc-500 text-xs mt-1 leading-relaxed italic">
                          {itemDesc}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="text-amber-400 font-bold text-sm whitespace-nowrap shrink-0 bg-amber-900/20 px-2 py-0.5 rounded-md">
                    {item.price}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============ GOLDEN DIVIDER ============
function GoldenDivider() {
  return (
    <div className="flex items-center justify-center gap-3 px-8 py-4">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent to-amber-700/50" />
      <span className="text-amber-600 text-xl">✦</span>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent to-amber-700/50" />
    </div>
  );
}

// ============ MAIN APP ============
export default function App() {
  const [lang, setLang] = useState<Lang>('de');
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(['shisha']));
  const [activeNav, setActiveNav] = useState('home');

  const t = translations[lang];
  const isRTL = lang === 'ar';

  const toggleLang = useCallback(() => {
    setLang(prev => (prev === 'de' ? 'ar' : 'de'));
  }, []);

  const toggleSection = useCallback((id: string) => {
    setOpenSections(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const scrollTo = useCallback((id: string) => {
    setActiveNav(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className={`min-h-screen bg-black text-white ${isRTL ? 'font-arabic' : 'font-sans'}`} style={isRTL ? { fontFamily: "'Tajawal', 'Segoe UI', sans-serif" } : {}}>

      {/* ===== FIXED TOP BAR ===== */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-b border-amber-900/30">
        <div className="flex items-center justify-between px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-bold text-lg tracking-widest" style={{ fontFamily: "'Playfair Display', serif" }}>NARA</span>
          </div>
          <button
            onClick={toggleLang}
            className="px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-700 to-amber-900 text-white text-sm font-semibold border border-amber-600/50 hover:from-amber-600 hover:to-amber-800 active:scale-95 transition-all shadow-lg shadow-amber-900/30"
          >
            {t.langToggle}
          </button>
        </div>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section id="home" className="pt-16 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/10 via-black to-black" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-700/8 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col items-center pt-8 px-4">
          {/* Logo */}
          <div className="relative mb-6 float-animation">
            <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-amber-800/30 to-amber-950/30 border-2 border-amber-700/40 flex items-center justify-center pulse-gold p-1">
              <img
                src="https://i.ibb.co/M56kkccZ/logo.png"
                alt="NARA SHISHA BAR"
                className="w-full h-full rounded-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div className="w-full h-full rounded-full bg-gradient-to-br from-zinc-900 to-black items-center justify-center border border-amber-800/30 absolute inset-1 hidden flex-col">
                <div className="text-amber-400 text-3xl sm:text-4xl font-black tracking-wider" style={{ fontFamily: "'Playfair Display', serif" }}>NARA</div>
                <div className="text-amber-600/80 text-[8px] sm:text-[9px] tracking-[0.25em] uppercase mt-1">Shisha Bar</div>
              </div>
            </div>
            <div className="absolute -inset-4 bg-amber-500/15 rounded-full blur-3xl -z-10" />
            <div className="absolute -inset-1 bg-amber-600/10 rounded-full blur-xl -z-10" />
          </div>

          {/* Welcome text */}
          <h1 className="gold-shimmer text-2xl sm:text-3xl font-bold text-center mb-2" style={{ fontFamily: isRTL ? "'Tajawal', sans-serif" : "'Playfair Display', serif" }}>
            {t.welcome}
          </h1>
          <p className="text-amber-600/60 text-sm text-center max-w-xs mb-6">
            {t.subtitle}
          </p>

          {/* Quick action buttons */}
          <div className="flex gap-3 w-full max-w-sm">
            <a href="tel:+4915224152155" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 text-white font-semibold text-sm border border-amber-600/40 active:scale-95 transition-all shadow-lg shadow-amber-900/40">
              <PhoneIcon />
              <span>Jwan</span>
            </a>
            <a href="tel:+4915789677675" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 text-white font-semibold text-sm border border-amber-600/40 active:scale-95 transition-all shadow-lg shadow-amber-900/40">
              <PhoneIcon />
              <span>Hasan</span>
            </a>
          </div>
        </div>
      </section>

      <GoldenDivider />

      {/* ===== MENU SECTION ===== */}
      <section id="menu" className="px-3 sm:px-4 pb-8">
        <div className="max-w-lg mx-auto">
          <h2 className="text-center text-2xl font-bold mb-6" style={{ fontFamily: isRTL ? "'Tajawal', sans-serif" : "'Playfair Display', serif" }}>
            <span className="gold-shimmer">{t.menu}</span>
          </h2>

          {menuSections.map(section => (
            <AccordionSection
              key={section.id}
              section={section}
              lang={lang}
              isOpen={openSections.has(section.id)}
              onToggle={() => toggleSection(section.id)}
            />
          ))}
        </div>
      </section>

      <GoldenDivider />

      {/* ===== EVENTS SECTION ===== */}
      <section id="events" className="px-4 pb-8">
        <div className="max-w-lg mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-amber-950/40 via-zinc-900/80 to-amber-950/40 border border-amber-800/30 p-6 sm:p-8">
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-amber-700/40 rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-amber-700/40 rounded-br-2xl" />

            <h2 className="text-center text-xl sm:text-2xl font-bold mb-4 text-amber-400" style={{ fontFamily: isRTL ? "'Tajawal', sans-serif" : "'Playfair Display', serif" }}>
              🎉 {t.events}
            </h2>

            <p className="text-white/80 text-sm sm:text-base text-center leading-relaxed mb-3">
              {t.eventsText}
            </p>
            <p className="text-amber-600/60 text-xs sm:text-sm text-center mb-2">
              {t.eventsSubtext}
            </p>
            <p className="text-amber-500/80 text-sm text-center font-semibold mb-6">
              {t.eventsTeam}
            </p>

            <div className="space-y-3">
              <a
                href="tel:+4915789677675"
                className="flex items-center justify-center gap-3 w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 text-white font-bold text-base border border-amber-600/40 active:scale-95 transition-all shadow-lg shadow-amber-900/40"
              >
                <PhoneIcon />
                <span>Hasan: +49 157 89677675</span>
              </a>
              <a
                href="tel:+4915224152155"
                className="flex items-center justify-center gap-3 w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 text-white font-bold text-base border border-amber-600/40 active:scale-95 transition-all shadow-lg shadow-amber-900/40"
              >
                <PhoneIcon />
                <span>Jwan: +49 152 24152155</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <GoldenDivider />

      {/* ===== CONTACT SECTION ===== */}
      <section id="contact" className="px-4 pb-32">
        <div className="max-w-lg mx-auto">
          <h2 className="text-center text-2xl font-bold mb-6" style={{ fontFamily: isRTL ? "'Tajawal', sans-serif" : "'Playfair Display', serif" }}>
            <span className="gold-shimmer">{t.contact}</span>
          </h2>

          <div className="space-y-4">
            {/* Address */}
            <a
              href="https://maps.google.com/?q=Bahnhofstraße+10A,+44623+Herne"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-4 rounded-xl bg-zinc-900/60 border border-amber-900/20 hover:border-amber-700/40 transition-all active:scale-[0.98]"
            >
              <div className="text-amber-500 mt-0.5"><MapPinIcon /></div>
              <div>
                <p className="text-amber-400/60 text-xs uppercase tracking-wider mb-1">{t.address}</p>
                <p className="text-white/90 text-sm">Bahnhofstraße 10A, 44623 Herne</p>
              </div>
            </a>

            {/* Phone Numbers */}
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-amber-900/20">
              <div className="flex items-center gap-2 mb-3">
                <div className="text-amber-500"><PhoneIcon /></div>
                <p className="text-amber-400/60 text-xs uppercase tracking-wider">{t.phone}</p>
              </div>
              <div className="space-y-2">
                <a href="tel:+4915789677675" className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50 hover:bg-amber-900/20 transition-all active:scale-[0.98]">
                  <div>
                    <span className="text-amber-400 text-sm font-semibold">Hasan</span>
                    <span className="text-white/70 text-sm mx-2">•</span>
                    <span className="text-white/80 text-sm">+49 157 89677675</span>
                  </div>
                  <span className="text-amber-500 text-xs bg-amber-900/30 px-2 py-1 rounded-md">{t.callNow}</span>
                </a>
                <a href="tel:+4915224152155" className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50 hover:bg-amber-900/20 transition-all active:scale-[0.98]">
                  <div>
                    <span className="text-amber-400 text-sm font-semibold">Jwan</span>
                    <span className="text-white/70 text-sm mx-2">•</span>
                    <span className="text-white/80 text-sm">+49 152 24152155</span>
                  </div>
                  <span className="text-amber-500 text-xs bg-amber-900/30 px-2 py-1 rounded-md">{t.callNow}</span>
                </a>
              </div>
            </div>

            {/* Email */}
            <a
              href="mailto:narashishabar.de@gmail.com"
              className="flex items-start gap-3 p-4 rounded-xl bg-zinc-900/60 border border-amber-900/20 hover:border-amber-700/40 transition-all active:scale-[0.98]"
            >
              <div className="text-amber-500 mt-0.5"><MailIcon /></div>
              <div>
                <p className="text-amber-400/60 text-xs uppercase tracking-wider mb-1">{t.email}</p>
                <p className="text-white/90 text-sm">narashishabar.de@gmail.com</p>
              </div>
            </a>

            {/* Social Media */}
            <div className="pt-4">
              <p className="text-amber-400/60 text-xs uppercase tracking-wider text-center mb-4">{t.followUs}</p>
              <div className="flex items-center justify-center gap-4">
                <a href="https://x.com/NarashishaHerne" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-zinc-800/80 border border-amber-900/30 flex items-center justify-center text-amber-400 hover:text-amber-300 hover:border-amber-600/50 hover:bg-amber-900/20 transition-all active:scale-90">
                  <XIcon />
                </a>
                <a href="https://www.instagram.com/narashishabar.de/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-zinc-800/80 border border-amber-900/30 flex items-center justify-center text-amber-400 hover:text-amber-300 hover:border-amber-600/50 hover:bg-amber-900/20 transition-all active:scale-90">
                  <InstagramIcon />
                </a>
                <a href="https://www.youtube.com/@NaraShishaBar" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-zinc-800/80 border border-amber-900/30 flex items-center justify-center text-amber-400 hover:text-amber-300 hover:border-amber-600/50 hover:bg-amber-900/20 transition-all active:scale-90">
                  <YouTubeIcon />
                </a>
                <a href="https://www.tiktok.com/@narashishabar" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-zinc-800/80 border border-amber-900/30 flex items-center justify-center text-amber-400 hover:text-amber-300 hover:border-amber-600/50 hover:bg-amber-900/20 transition-all active:scale-90">
                  <TikTokIcon />
                </a>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-amber-900/20 text-center">
            <p className="text-amber-700/40 text-xs">
              © {new Date().getFullYear()} NARA SHISHA BAR. {t.rights}.
            </p>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM NAVIGATION (Mobile) ===== */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-t border-amber-900/40">
        <div className="flex items-center justify-around py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]">
          <button
            onClick={() => scrollTo('home')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all ${activeNav === 'home' ? 'text-amber-400' : 'text-zinc-500'}`}
          >
            <HomeIcon />
            <span className="text-[10px]">{t.navHome}</span>
          </button>
          <button
            onClick={() => scrollTo('menu')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all ${activeNav === 'menu' ? 'text-amber-400' : 'text-zinc-500'}`}
          >
            <MenuIcon />
            <span className="text-[10px]">{t.navMenu}</span>
          </button>
          {/* Central Call Button */}
          <a
            href="tel:+4915224152155"
            className="relative -mt-6 w-14 h-14 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white shadow-xl shadow-amber-900/50 border-4 border-black active:scale-90 transition-all pulse-gold"
          >
            <PhoneIcon />
          </a>
          <button
            onClick={() => scrollTo('events')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all ${activeNav === 'events' ? 'text-amber-400' : 'text-zinc-500'}`}
          >
            <CalendarIcon />
            <span className="text-[10px]">{t.navEvents}</span>
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all ${activeNav === 'contact' ? 'text-amber-400' : 'text-zinc-500'}`}
          >
            <MailIcon />
            <span className="text-[10px]">{t.navContact}</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
