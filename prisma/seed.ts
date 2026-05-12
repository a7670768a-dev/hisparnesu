import { PrismaClient, Role, Gender, Audience, PostStatus, AdPlacement, AdFormat, AdStatus } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { hash } from 'bcryptjs';
import 'dotenv/config';

const adapter = new PrismaPg(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });

const CATEGORIES = [
  { id: 'food', label: 'מזון וקייטרינג', hue: 32 },
  { id: 'books', label: 'ספרי קודש', hue: 200 },
  { id: 'tech', label: 'טכנולוגיה', hue: 230 },
  { id: 'design', label: 'עיצוב ודפוס', hue: 280 },
  { id: 'real', label: 'נדל"ן', hue: 8 },
  { id: 'edu', label: 'חינוך והדרכה', hue: 150 },
  { id: 'finance', label: 'פיננסים', hue: 195 },
  { id: 'health', label: 'בריאות', hue: 130 },
  { id: 'event', label: 'אירועים', hue: 340 },
  { id: 'service', label: 'שירותים לעסק', hue: 50 },
];

async function main() {
  console.log('🌱 Starting seed...');

  // Clean existing data
  await prisma.like.deleteMany();
  await prisma.view.deleteMany();
  await prisma.galleryImage.deleteMany();
  await prisma.businessHours.deleteMany();
  await prisma.service.deleteMany();
  await prisma.product.deleteMany();
  await prisma.business.deleteMany();
  await prisma.podcastEpisode.deleteMany();
  await prisma.podcastSeries.deleteMany();
  await prisma.post.deleteMany();
  await prisma.ad.deleteMany();
  await prisma.inquiry.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  // Create admin user
  const adminHash = await hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      fullName: 'אהרן גרטנהויז',
      email: 'admin@hisparnesu.co.il',
      passwordHash: adminHash,
      role: Role.admin,
      gender: Gender.male,
    },
  });

  // Create editor user
  const editorHash = await hash('editor123', 10);
  await prisma.user.create({
    data: {
      fullName: 'שרה לוי',
      email: 'editor@hisparnesu.co.il',
      passwordHash: editorHash,
      role: Role.editor,
      gender: Gender.female,
    },
  });

  // Create owner user
  const ownerHash = await hash('owner123', 10);
  const owner1 = await prisma.user.create({
    data: {
      fullName: 'משה כהן',
      email: 'moshe@hisparnesu.co.il',
      passwordHash: ownerHash,
      role: Role.owner,
      gender: Gender.male,
    },
  });

  console.log('✅ Users created');

  // Create businesses
  const bizData = [
    { id: 1, name: 'מטעמי הקהילה', tagline: 'קייטרינג חסידי לאירועים גדולים וקטנים, עם תפריט שמתחשב בכל מנהג', category: 'food', regions: ['אשדוד', 'אלעד', 'ירושלים'], hearts: 142, views: 3284, sponsored: true },
    { id: 2, name: 'ספרי הר ציון', tagline: 'בית מסחר ספרי קודש - מהדורות חדשות וישנות, ספרי חסידות נדירים', category: 'books', regions: ['ירושלים', 'בני ברק'], hearts: 89, views: 2145, sponsored: false },
    { id: 3, name: 'התקדמות דיגיטל', tagline: 'בניית אתרים ואפליקציות לעסקים - התמחות במגזר החרדי', category: 'tech', regions: ['ירושלים', 'בני ברק', 'אלעד'], hearts: 67, views: 1893, sponsored: false },
    { id: 4, name: 'דפוס המודפיס', tagline: 'דפוס דיגיטלי והדפסה על קשיחים - מענה מהיר וגמיש', category: 'design', regions: ['אשדוד', 'בני ברק'], hearts: 54, views: 1729, sponsored: false },
    { id: 5, name: 'נדל"ן הקהילה', tagline: 'תיווך ויעוץ נדל"ן - דירות, מסחרי ופרויקטים בכל הארץ', category: 'real', regions: ['אשדוד', 'בית שמש', 'מודיעין עילית'], hearts: 124, views: 4521, sponsored: true },
    { id: 6, name: 'יד שלמה - חינוך', tagline: 'הדרכה והכשרות לבעלי עסקים ויזמים מתחילים', category: 'edu', regions: ['ירושלים', 'בני ברק', 'אלעד', 'אשדוד'], hearts: 78, views: 1456, sponsored: false },
    { id: 7, name: 'הנהלת חשבונות הרב', tagline: 'הנהלת חשבונות, יעוץ מס וליווי עסקי - לעצמאים וחברות', category: 'finance', regions: ['בני ברק', 'אלעד', 'ירושלים'], hearts: 91, views: 2671, sponsored: false },
    { id: 8, name: 'בריאות שלמה', tagline: 'מרפאת רפואה משלימה - דיקור, נטורופתיה ויעוץ תזונה', category: 'health', regions: ['בית שמש', 'ירושלים'], hearts: 67, views: 1923, sponsored: false },
    { id: 9, name: 'יום שמח', tagline: 'הפקת אירועים, סידורי שולחנות וקישוטים לכל אירוע', category: 'event', regions: ['אשדוד', 'אלעד', 'בני ברק'], hearts: 102, views: 2856, sponsored: false },
    { id: 10, name: 'פרסטר מערכות', tagline: 'מצלמות אבטחה, אזעקות ומערכות תקשורת לעסקים', category: 'tech', regions: ['אשדוד', 'בני ברק'], hearts: 38, views: 1527, sponsored: false },
    { id: 11, name: 'מאפיית חיים', tagline: 'מאפייה בוטיק - לחמים מסורתיים, חלות לשבת ועוגות לאירועים', category: 'food', regions: ['אשדוד'], hearts: 156, views: 3892, sponsored: false },
    { id: 12, name: 'web-vibe', tagline: 'בניית אתרים ואוטומציה - אתרים מהירים שמייצרים לידים', category: 'tech', regions: ['אלעד', 'ירושלים'], hearts: 41, views: 1334, sponsored: false },
    { id: 13, name: 'אדריכלות הרובע', tagline: 'אדריכלות פנים ועיצוב פנים לבתים ועסקים', category: 'design', regions: ['ירושלים', 'בית שמש'], hearts: 73, views: 1980, sponsored: true },
    { id: 14, name: 'תרגום ועריכה', tagline: 'תרגומים מקצועיים אנגלית-עברית-יידיש ועריכת ספרים', category: 'service', regions: ['ירושלים', 'בני ברק'], hearts: 28, views: 1102, sponsored: false },
    { id: 15, name: 'גני שעשועים', tagline: 'תכנון וייצור גני שעשועים בטיחותיים למוסדות וגני ילדים', category: 'service', regions: ['בני ברק', 'אלעד', 'ירושלים'], hearts: 49, views: 1567, sponsored: false },
    { id: 16, name: 'משכנתאות חכמות', tagline: 'ייעוץ משכנתאות אישי - חוסכים אלפי שקלים על המסלול הנכון', category: 'finance', regions: ['ירושלים', 'בית שמש', 'אשדוד'], hearts: 134, views: 3221, sponsored: false },
    { id: 17, name: 'תכשיטי אסתר', tagline: 'תכשיטי כסף וזהב בעבודת יד - מותאם לכלות ולמתנות', category: 'event', regions: ['בני ברק', 'ירושלים'], hearts: 88, views: 2104, sponsored: false },
    { id: 18, name: 'גן הילדים שלי', tagline: 'יעוץ חינוכי וגנים פרטיים - גישה חסידית עדכנית', category: 'edu', regions: ['אלעד', 'ביתר עילית'], hearts: 56, views: 1289, sponsored: false },
  ];

  const streetNames = ['הנביאים', 'הרצל', 'בן גוריון', 'הרב קוק', 'יפה נוף', 'התעשייה'];

  for (const biz of bizData) {
    const established = 2008 + (biz.id * 13) % 16;
    const phone = '053-' + (3110000 + biz.id * 71).toString().slice(0, 7);
    const emailName = biz.name.toLowerCase().replace(/[^a-z]/g, '').slice(0, 8);
    const websiteName = biz.name.toLowerCase().replace(/[^a-z]/g, '').slice(0, 10);
    const address = biz.regions[0] + ', רח׳ ' + streetNames[biz.id % 6] + ' ' + (3 + (biz.id * 7) % 40);

    const products: { name: string; price: string }[] = {
      1: [{name: 'תפריט שבת', price: '₪85 לאדם'}, {name: 'אירוע בר מצווה', price: 'מ-₪220'}, {name: 'שבע ברכות', price: 'מ-₪180'}],
      2: [{name: 'ש״ס וילנא', price: '₪1,890'}, {name: 'ליקוטי מוהר״ן מהדורה', price: '₪240'}],
      3: [{name: 'אתר תדמית', price: 'מ-₪3,200'}, {name: 'חנות אונליין', price: 'מ-₪8,500'}],
      4: [{name: 'כרטיסי ביקור 1000 יח׳', price: '₪120'}, {name: 'באנר 1.5×3', price: '₪240'}],
      5: [{name: 'תיווך דירה למכירה', price: '1.5% + מע״מ'}, {name: 'ייעוץ השקעה', price: '₪500/שעה'}],
      6: [{name: 'קורס יזמות 8 מפגשים', price: '₪1,800'}, {name: 'ליווי אישי', price: '₪400/מפגש'}],
      9: [{name: 'הפקת חתונה מלאה', price: 'מ-₪12,000'}],
      11: [{name: 'חלת זוגות', price: '₪22'}, {name: 'עוגת שבת מיוחדת', price: '₪95'}],
    }[biz.id] || [];

    const created = await prisma.business.create({
      data: {
        name: biz.name,
        tagline: biz.tagline,
        about: 'עסק מבוסס וותיק שמשרת את הקהילה החסידית כבר שנים. נוסד מתוך אמונה שעסקים פנימיים הם הלב הפועם של הקהילה — שירות אישי, מחירים הוגנים, ויחס של בן בית.',
        category: biz.category,
        regions: biz.regions,
        hearts: biz.hearts,
        views: biz.views,
        sponsored: biz.sponsored,
        phone,
        whatsapp: true,
        email: emailName + '@example.co.il',
        website: 'www.' + websiteName + '.co.il',
        address,
        established,
        geoLat: 31.7 + ((biz.id * 0.013) % 0.8),
        geoLng: 34.6 + ((biz.id * 0.011) % 1.8),
        ownerId: biz.id === 1 ? owner1.id : admin.id,
      },
    });

    // Add products
    if (products.length > 0) {
      await prisma.product.createMany({
        data: products.map(p => ({ ...p, businessId: created.id })),
      });
    }

    // Add services
    await prisma.service.createMany({
      data: [
        { title: 'שירות מרכזי', desc: 'הליבה של מה שאנחנו עושים — באיכות גבוהה ובמחירים תחרותיים.', businessId: created.id },
        { title: 'משלוחים', desc: 'משלוחים מהירים לכל אזור הפעילות, ללא תוספת מחיר על הזמנות מעל ₪200.', businessId: created.id },
        { title: 'התאמה אישית', desc: 'אפשרות להתאמה אישית של המוצרים והשירותים לפי דרישת הלקוח.', businessId: created.id },
        { title: 'תמיכה ושירות', desc: 'תמיכה מלאה גם אחרי שהעסקה נסגרה — אנחנו כאן בשבילכם.', businessId: created.id },
      ],
    });

    // Add hours
    await prisma.businessHours.create({
      data: {
        businessId: created.id,
        sun: '09:00 - 18:00',
        mon: '09:00 - 18:00',
        tue: '09:00 - 18:00',
        wed: '09:00 - 18:00',
        thu: '09:00 - 19:00',
        fri: '08:30 - 13:30',
      },
    });
  }

  console.log('✅ Businesses created');

  // Create podcast series
  const foundationsSeries = await prisma.podcastSeries.create({
    data: {
      id: 'foundations',
      title: 'יסודות הפרנסה',
      description: 'הסדרה המכוננת — שמונה פרקים על כיצד עסק יהודי-חסידי נבנה מהיסוד',
      hue: 200,
      hearts: 412,
      views: 24813,
    },
  });

  await prisma.podcastEpisode.createMany({
    data: [
      { id: 'f1', seriesId: 'foundations', epNumber: 1, title: 'מי הם הלקוחות שלך — באמת', description: 'הפרק הפותח של הסדרה — נכנסים לעומק שאלת הפרסונה. עם הרב יצחק דודין על הלקוח החסידי מול הלקוח הכללי.', durationSec: 2052, guest: 'הרב יצחק דודין', tags: ['אסטרטגיה', 'שיווק', 'פרסונה'], hearts: 84, views: 3214, publishedAt: new Date('2026-01-15') },
      { id: 'f2', seriesId: 'foundations', epNumber: 2, title: 'תמחור בעולם של אמון', description: 'איך לתמחר נכון כשמדובר בקהילה סגורה? למה מחירים נמוכים מדי דווקא פוגעים באמון, ואיך לבנות סולם תמחור.', durationSec: 2498, guest: 'יוסי פרידמן, יועץ עסקי', tags: ['תמחור', 'מחיר', 'עסקאות'], hearts: 71, views: 2876, publishedAt: new Date('2026-02-05') },
      { id: 'f3', seriesId: 'foundations', epNumber: 3, title: 'מותג לעסק חסידי — האם זה אפשרי?', description: 'מותג אינו רק לוגו. בפרק הזה מנתחים שלושה עסקים חסידיים שנגעו במשהו אמיתי, ושלושה שהחמיצו.', durationSec: 2335, guest: 'אהרן גרטנהויז + פנל', tags: ['מותג', 'זהות', 'תקשורת'], hearts: 63, views: 2541, publishedAt: new Date('2026-02-19') },
      { id: 'f4', seriesId: 'foundations', epNumber: 4, title: 'איפה האחים שלי? — עסקים משפחתיים', description: 'עסק משפחתי הוא דבר עדין. גבולות, ירושה, רגשות. מה מצליח ומה לא, ומה ההבדל בין מצליחים לכושלים.', durationSec: 2761, guest: 'מוטי ברגר', tags: ['משפחה', 'גבולות'], hearts: 58, views: 1987, publishedAt: new Date('2026-03-05') },
      { id: 'f5', seriesId: 'foundations', epNumber: 5, title: 'דיגיטל בלי לאבד את הנשמה', description: 'אינסטגרם, ווצאפ, אתרים — איך משתמשים בהם בלי לאבד את הפנימיות שלנו? עם פאנל של בעלי עסקים.', durationSec: 3134, guest: 'פאנל בעלי עסקים', tags: ['דיגיטל', 'שיווק'], hearts: 102, views: 4128, publishedAt: new Date('2026-03-19') },
      { id: 'f6', seriesId: 'foundations', epNumber: 6, title: 'הכוח של הקהילה — איגוד עסקים', description: 'למה כדאי להצטרף לאיגוד? איך עסקים שנמצאים במעגל סגור מצליחים יותר? סטטיסטיקות וסיפורי הצלחה.', durationSec: 1787, guest: 'ר׳ אפרים וובר', tags: ['קהילה', 'איגוד'], hearts: 91, views: 2934, publishedAt: new Date('2026-04-02') },
      { id: 'f7', seriesId: 'foundations', epNumber: 7, title: 'כשהעסק מתחיל לכאוב', description: 'מתי לקחת אוויר, מתי לסגור, מתי להתעקש. שלושה בעלי עסקים מספרים על הרגעים שהכאיבו - ועל מה שלמדו.', durationSec: 2662, guest: 'פאנל פתוח', tags: ['קושי', 'משברים'], hearts: 88, views: 3567, publishedAt: new Date('2026-04-16') },
      { id: 'f8', seriesId: 'foundations', epNumber: 8, title: 'התפרנסו — לאן מכאן?', description: 'פרק החתימה של הסדרה. הסיכום והאופק - האם אפשר להקים כלכלה פנימית באמת? התשובה שלנו: כן.', durationSec: 1868, guest: 'הנהלת התפרנסו', tags: ['חזון', 'סיכום'], hearts: 47, views: 1742, publishedAt: new Date('2026-05-01') },
    ],
  });

  await prisma.podcastSeries.create({
    data: {
      id: 'stories',
      title: 'סיפורי הצלחה',
      description: 'שיחות ארוכות וכנות עם יזמים שעשו את זה — בלי קישוטים',
      hue: 195,
      hearts: 528,
      views: 31207,
    },
  });

  await prisma.podcastEpisode.createMany({
    data: [
      { id: 's1', seriesId: 'stories', epNumber: 1, title: 'מ-0 ל-12 סניפים — סיפורה של ״מטעמי הקהילה״', description: 'איך מתחילים קייטרינג בלי הון התחלתי, ולמה הכי קל לטעות בשנה השלישית.', durationSec: 3503, guest: 'הרב משה ז.', tags: ['קייטרינג', 'הקמה'], hearts: 184, views: 6821, publishedAt: new Date('2025-12-15') },
      { id: 's2', seriesId: 'stories', epNumber: 2, title: 'הוצאה לאור בעידן ספרי קודש דיגיטליים', description: 'איך שורדת חנות ספרים ב-2026? עם בעל ״ספרי הר ציון״ על המעבר לדיגיטל מבלי לפגוע במורשת.', durationSec: 2831, guest: 'ר׳ אברהם פ.', tags: ['ספרים', 'דיגיטציה'], hearts: 112, views: 4231, publishedAt: new Date('2026-01-10') },
      { id: 's3', seriesId: 'stories', epNumber: 3, title: 'נשים יזמיות — שלוש בעלות עסקים מספרות', description: 'שיחה פתוחה עם שלוש נשים שניהלו עסק לצד משפחה - על האיזון, על הגאווה ועל המחירים.', durationSec: 3825, guest: 'פאנל נשים יזמיות', tags: ['נשים', 'יזמות', 'משפחה'], hearts: 217, views: 8412, publishedAt: new Date('2026-02-14') },
      { id: 's4', seriesId: 'stories', epNumber: 4, title: 'מהפיכת התעשייה - רובוטיקה במגזר', description: 'בעלי מפעלי טקסטיל ומזון מספרים איך עברו לאוטומציה - והאתגרים בדרך.', durationSec: 3150, guest: 'יעקב כהן + עוד', tags: ['תעשייה', 'אוטומציה'], hearts: 134, views: 5193, publishedAt: new Date('2026-03-10') },
      { id: 's5', seriesId: 'stories', epNumber: 5, title: 'הסיפור שלא סופר - כישלון שווה זהב', description: 'יזם שהפסיד הכל ובנה מחדש - על המתנה הגדולה שיש בכישלון אמיתי.', durationSec: 2478, guest: 'דוד ש.', tags: ['כישלון', 'התאוששות'], hearts: 96, views: 3782, publishedAt: new Date('2026-04-08') },
    ],
  });

  await prisma.podcastSeries.create({
    data: {
      id: 'shorts',
      title: 'שורטים — שאלות חכמות',
      description: 'פרקים קצרים של 8–12 דקות. תשובה מהירה לשאלה שמטרידה את כל בעלי העסקים',
      hue: 32,
      hearts: 297,
      views: 18342,
    },
  });

  await prisma.podcastEpisode.createMany({
    data: [
      { id: 'sh1', seriesId: 'shorts', epNumber: 1, title: 'איך מגיבים לביקורת ברשת?', description: 'תגובה תוך 24 שעות. אישית. בלי להגן על עצמך. שלושה כללים שמשנים הכל.', durationSec: 684, guest: '', tags: ['ביקורת', 'מוניטין'], hearts: 142, views: 5821, publishedAt: new Date('2026-04-20') },
      { id: 'sh2', seriesId: 'shorts', epNumber: 2, title: 'מתי לפטר עובד?', description: 'התשובה הקצרה: שלושה חודשים אחרי שכבר ידעת. למה אנחנו דוחים, וכמה זה עולה לנו.', durationSec: 588, guest: '', tags: ['ניהול', 'עובדים'], hearts: 87, views: 4234, publishedAt: new Date('2026-04-27') },
      { id: 'sh3', seriesId: 'shorts', epNumber: 3, title: 'הצעת מחיר - כתובה או טלפונית?', description: 'תמיד כתובה. תמיד. אבל יש דקות שמותרות לטלפון - ומתי הן.', durationSec: 492, guest: '', tags: ['מכירות', 'הצעות מחיר'], hearts: 64, views: 3893, publishedAt: new Date('2026-05-04') },
      { id: 'sh4', seriesId: 'shorts', epNumber: 4, title: 'כמה זמן לעקוב אחרי הצעה?', description: 'הכלל: שלוש פעמים, בשלושה ערוצים, בשלושה ימים. ולמה הרוב מוותרים אחרי פעם אחת.', durationSec: 633, guest: '', tags: ['מכירות', 'מעקב'], hearts: 73, views: 4394, publishedAt: new Date('2026-05-11') },
    ],
  });

  console.log('✅ Podcasts created');

  // Create posts
  const posts = [
    { id: 'c1', title: 'איך בנינו אתר חדש בשבוע אחד', author: 'web-vibe', category: 'tech', audience: Audience.all, status: PostStatus.published, excerpt: 'תהליך מואץ לבניית אתרים — איך אנחנו עושים את זה ולמה זה עובד דווקא לעסקים קטנים בקהילה.', body: 'הסיפור מתחיל בלקוח שבא אלינו עם דד-ליין של 7 ימים. אתר מלא, חיבור למערכת תשלומים, וצורך לעלות לאוויר לפני ראש חודש. הראשון להפתעות היה גילוי ש-90% מהזמן בעצם הולך על תוכן, לא על קוד.', views: 2841, hearts: 142, publishedAt: new Date('2026-02-15') },
    { id: 'c2', title: 'מתכון לחלת זוגות שלא נכשלת', author: 'מאפיית חיים', category: 'food', audience: Audience.women, status: PostStatus.published, excerpt: 'התכנית שלי לחלת שבת מושלמת — נימוקים מאחורי כל שלב, וטריקים שלמדתי אחרי 12 שנים במאפייה.', body: 'חלה היא הדבר הראשון שלמדתי, והאחרון שעוד לא הגעתי לסוף שלו. במאמר הזה אני חולקת את הגרסה הביתית של החלה שלנו.', views: 5821, hearts: 312, publishedAt: new Date('2026-01-20') },
    { id: 'c3', title: 'איך מתמחרים פרויקט נדל"ן?', author: 'נדל"ן הקהילה', category: 'real', audience: Audience.all, status: PostStatus.published, excerpt: 'חמשת השאלות שאני שואל לפני שאני נותן הערכת שווי — ולמה רוב המתווכים מפספסים את השלישית.', body: 'אחרי 15 שנה בשטח, אני יכול לומר שתמחור נכון הוא 80% מההצלחה של עסקה.', views: 1922, hearts: 87, publishedAt: new Date('2026-03-10') },
    { id: 'c4', title: 'תכשיטים לכלה — איך לבחור?', author: 'תכשיטי אסתר', category: 'event', audience: Audience.women, status: PostStatus.pending, excerpt: 'מדריך מקיף לבחירת תכשיטים לכלה — מה חשוב, מה לא, ואיך לא ליפול במלכודות.', body: 'בכל שנה אני מקבלת מאות שאלות מאמהות לכלה.', views: 0, hearts: 0 },
    { id: 'c5', title: 'משכנתא ראשונה — 7 טעויות שצריך להימנע מהן', author: 'משכנתאות חכמות', category: 'finance', audience: Audience.all, status: PostStatus.pending, excerpt: 'הטעויות הכי שכיחות שראיתי בעשור האחרון — וכמה הן עולות בפועל לכל לקוח.', body: 'אני מלווה משפחות בלקיחת משכנתאות כבר עשור.', views: 0, hearts: 0 },
    { id: 'c6', title: 'דיגיטל בעולם של ספרי קודש', author: 'ספרי הר ציון', category: 'books', audience: Audience.men, status: PostStatus.revision_requested, excerpt: 'איך עברנו לדיגיטל בלי לאבד את המהות.', body: 'מעבר לדיגיטל בחנות ספרים זה אתגר עצום.', views: 0, hearts: 0 },
    { id: 'c7', title: 'שלוש מערכות CRM שניסיתי — וזו שנשארה', author: 'web-vibe', category: 'tech', audience: Audience.all, status: PostStatus.published, excerpt: 'CRM הוא לא תוכנה, זה הרגל.', body: 'CRM הוא הדבר שאתה הכי שונא להגדיר ואחר כך הכי תודה לעצמך שעשית.', views: 1834, hearts: 96, publishedAt: new Date('2026-04-05') },
    { id: 'c8', title: 'שיפוץ כשר — מה צריך לדעת לפני שמתחילים', author: 'בריאות שלמה', category: 'real', audience: Audience.all, status: PostStatus.published, excerpt: 'הלכות, אישורים, ולוחות זמנים — מדריך מעשי לבעלי דירות.', body: 'אחרי 20 שנה בשיפוצים בקהילה, אני יודע איפה הטעויות הקלאסיות.', views: 3211, hearts: 124, publishedAt: new Date('2026-04-10') },
    { id: 'c9', title: 'מתכון לעוגת גבינה אפויה — בלי תוספות', author: 'מאפיית חיים', category: 'food', audience: Audience.women, status: PostStatus.published, excerpt: 'עוגת הגבינה הכי פשוטה שאפיתי. חמישה חומרים, שלושים דקות.', body: 'עוגת גבינה היא מבחן לכל אופה. הנה הגרסה שלי, המינימליסטית.', views: 4218, hearts: 251, publishedAt: new Date('2026-03-15') },
    { id: 'c10', title: 'איך לבחור רואה חשבון לעסק שלך', author: 'משכנתאות חכמות', category: 'finance', audience: Audience.all, status: PostStatus.published, excerpt: 'רוב בעלי העסקים בוחרים רואה חשבון בגלל המלצה. זו טעות.', body: 'רואה חשבון טוב חוסך לך הרבה כסף. הנה איך לבחור.', views: 2147, hearts: 78, publishedAt: new Date('2026-03-20') },
    { id: 'c11', title: 'מדריך לארגון אירוע 200 איש', author: 'יום שמח', category: 'event', audience: Audience.all, status: PostStatus.published, excerpt: 'מטיימליין, דרך התקציב ועד הלוגיסטיקה ביום עצמו.', body: 'אירוע גדול הוא פרויקט. הנה איך ניגשים לזה.', views: 2934, hearts: 117, publishedAt: new Date('2026-03-25') },
    { id: 'c12', title: 'הלכות מסחר בעידן הדיגיטלי', author: 'ספרי הר ציון', category: 'books', audience: Audience.men, status: PostStatus.published, excerpt: 'תשובות הרבנים בנושאי מסחר אונליין — סיכום קצר ומקורות מורחבים.', body: 'מסחר אונליין מעלה הלכות חדשות. כאן ריכזנו את התשובות.', views: 1672, hearts: 89, publishedAt: new Date('2026-02-10') },
    { id: 'c13', title: 'איך לבנות סדרת תוכן לאינסטגרם — בלי לאבד עצמך', author: 'web-vibe', category: 'tech', audience: Audience.all, status: PostStatus.published, excerpt: 'תכנים שמייצרים לקוחות, לא רק עוקבים.', body: 'אינסטגרם זה לא רק תמונות יפות. הנה איך לעבוד נכון.', views: 2412, hearts: 134, publishedAt: new Date('2026-02-20') },
    { id: 'c14', title: 'בית קפה בקהילה — אסטרטגיה של רווחיות', author: 'אדריכלות הרובע', category: 'food', audience: Audience.all, status: PostStatus.published, excerpt: 'בית קפה רווחי בקהילה אינו רק עניין של קפה טוב.', body: 'בית קפה הוא עסק עדין. הנה האסטרטגיה שלנו.', views: 3527, hearts: 162, publishedAt: new Date('2026-02-25') },
    { id: 'c15', title: 'חוזה שכירות לעסק — סעיפים שצריך להוסיף', author: 'נדל"ן הקהילה', category: 'real', audience: Audience.all, status: PostStatus.published, excerpt: 'חוזה סטנדרטי אינו מספיק.', body: 'חוזה שכירות לעסק שונה מחוזה דירה. הנה המדריך.', views: 1845, hearts: 74, publishedAt: new Date('2026-01-25') },
    { id: 'c16', title: 'תזרים מזומנים — איך לא ליפול בקצוות החודש', author: 'משכנתאות חכמות', category: 'finance', audience: Audience.all, status: PostStatus.published, excerpt: 'תזרים זה לא רווח. עסקים רווחיים נופלים בגלל תזרים.', body: 'תזרים מזומנים הוא הדבר החשוב ביותר בעסק קטן.', views: 4118, hearts: 187, publishedAt: new Date('2026-01-30') },
    { id: 'c17', title: 'איך מובילים קייטרינג ל-500 איש', author: 'מטעמי הקהילה', category: 'food', audience: Audience.all, status: PostStatus.published, excerpt: 'תכנון, ביצוע ולוגיסטיקה. סיפור של חתונה אחת — וכל הלקחים.', body: 'אירוע גדול הוא מבחן לכל קייטרינג.', views: 2814, hearts: 121, publishedAt: new Date('2026-01-10') },
    { id: 'c18', title: 'שיווק לאירוע — מה עובד ומה לא', author: 'יום שמח', category: 'event', audience: Audience.all, status: PostStatus.published, excerpt: 'בחינה כנה של ערוצי השיווק — מה מחזיר השקעה ומה לא.', body: 'שיווק לאירוע הוא תחום בפני עצמו.', views: 1632, hearts: 64, publishedAt: new Date('2025-12-20') },
    { id: 'c19', title: 'ילדים בעסק המשפחתי — מתי ואיך?', author: 'מטעמי הקהילה', category: 'edu', audience: Audience.all, status: PostStatus.published, excerpt: 'שילוב ילדים בעסק המשפחתי הוא הזדמנות — אבל גם סכנה.', body: 'עסק משפחתי בנוי על שילוב הדורות.', views: 2298, hearts: 109, publishedAt: new Date('2025-12-15') },
    { id: 'c20', title: 'גיוס עובד ראשון — צ׳קליסט מעשי', author: 'גן הילדים שלי', category: 'edu', audience: Audience.all, status: PostStatus.published, excerpt: 'מהרגע שאתה מחליט לגייס ועד היום הראשון בעבודה.', body: 'גיוס עובד ראשון הוא צעד גדול.', views: 1958, hearts: 92, publishedAt: new Date('2025-11-20') },
    { id: 'c21', title: 'הוצאה לאור — בין מסורת לדיגיטל', author: 'ספרי הר ציון', category: 'books', audience: Audience.all, status: PostStatus.published, excerpt: 'איך שומרים על איכות המקור בהוצאה דיגיטלית?', body: 'הוצאה לאור היא יותר מהדפסה. הנה התהליך שלנו.', views: 1284, hearts: 67, publishedAt: new Date('2026-03-05') },
    { id: 'c22', title: 'חמש טעויות נפוצות באפיית חלות', author: 'מאפיית חיים', category: 'food', audience: Audience.men, status: PostStatus.published, excerpt: 'המדריך המלא מתוך עשור של ניסיון.', body: 'כשאני נשאל מה הדבר החשוב ביותר, התשובה שלי תמיד מפתיעה: זה לא הכסף, ולא הזמן — זה הסבלנות.', views: 2274, hearts: 183, publishedAt: new Date('2026-05-01') },
    { id: 'c23', title: 'איך לנהל מטבח של 100 מנות ביום', author: 'מטעמי הקהילה', category: 'food', audience: Audience.all, status: PostStatus.published, excerpt: 'המדריך המלא מתוך עשור של ניסיון.', body: 'ניהול מטבח בקנה מידה הוא אתגר.', views: 4710, hearts: 91, publishedAt: new Date('2026-05-05') },
  ];

  for (const post of posts) {
    await prisma.post.create({
      data: {
        id: post.id,
        title: post.title,
        author: post.author,
        category: post.category,
        audience: post.audience,
        status: post.status,
        excerpt: post.excerpt,
        body: `<p>${post.body}</p>`,
        views: post.views || 0,
        hearts: post.hearts || 0,
        publishedAt: (post as any).publishedAt || null,
      },
    });
  }

  console.log('✅ Posts created');

  // Create ads
  await prisma.ad.createMany({
    data: [
      {
        advertiser: 'מטעמי הקהילה',
        targetUrl: 'https://example.com/matamei',
        placement: AdPlacement.sidebar_business,
        format: AdFormat.square,
        status: AdStatus.active,
        altText: 'מטעמי הקהילה — קייטרינג חסידי',
        dailyBudget: 50,
        notes: 'פרסומת בית לפסח',
        startsAt: new Date('2026-04-01'),
        endsAt: new Date('2026-06-30'),
      },
      {
        advertiser: 'ספרי הר ציון',
        targetUrl: 'https://example.com/books',
        placement: AdPlacement.sidebar_community,
        format: AdFormat.tall,
        status: AdStatus.active,
        altText: 'ספרי הר ציון — ספרי קודש',
        dailyBudget: 30,
        notes: '',
        startsAt: new Date('2026-03-01'),
        endsAt: new Date('2026-07-31'),
      },
      {
        advertiser: 'נדל"ן הקהילה',
        targetUrl: 'https://example.com/nadlan',
        placement: AdPlacement.inline_article,
        format: AdFormat.banner,
        status: AdStatus.paused,
        altText: 'נדל"ן הקהילה',
        dailyBudget: 80,
        notes: 'ממתין לאישור תמונה',
      },
    ],
  });

  console.log('✅ Ads created');

  // Create sample inquiries
  await prisma.inquiry.createMany({
    data: [
      {
        name: 'יצחק שפירא',
        email: 'yitzhak@example.com',
        phone: '052-111-2233',
        subject: 'הצטרפות לאיגוד',
        message: 'שלום, אני בעל עסק לתיקון מחשבים באשדוד ומעוניין להצטרף לאיגוד. כיצד ניתן להצטרף?',
        status: 'new',
      },
      {
        name: 'חנה ברגר',
        email: 'chana@example.com',
        phone: '053-444-5566',
        subject: 'פרסום באתר',
        message: 'שלום, אני מנהלת גן ילדים פרטי ורוצה לפרסם את העסק שלי באתר האיגוד. מה המחירים?',
        status: 'in_progress',
        response: 'שלום חנה, שמחים לשמוע! נחזור אליך תוך 24 שעות עם פרטי המחירים.',
      },
      {
        name: 'אברהם לוין',
        email: 'avraham@example.com',
        subject: 'שאלה טכנית',
        message: 'לא מצליח להתחבר לחשבון שלי. האם ניתן לאפס סיסמה?',
        status: 'closed',
        response: 'הבעיה טופלה, הסיסמה אופסה בהצלחה.',
      },
    ],
  });

  console.log('✅ Inquiries created');
  console.log('✅ Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
