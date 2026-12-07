/* ============================================================
 * The online-store questionnaire.
 *
 * The same engine as the website questionnaire (steps, questions, voice
 * recording, files, saving as you go) with a different set of questions.
 * Every question is optional; where it makes sense a choice says
 * "לא יודע, תעזרו לי". The owner can edit it like the website one.
 * Question ids start with the step they belong to ("catalog_cats"), so the
 * summary can group the answers.
 * ============================================================ */
import type { BriefForm, CustomQ, StepKey } from "./briefform";

const DK = "לא יודע, תעזרו לי";

export const STORE_PAGES = [
  "אודות",
  "צור קשר",
  "שאלות נפוצות",
  "משלוחים והחזרות",
  "תקנון ומדיניות פרטיות",
  "מדריכים ומידע שימושי",
  "גלריה",
  "המלצות לקוחות",
  "מאמרים / בלוג",
];

export const STORE_HOME = ["מוצרים חדשים", "מבצעים", "הקטגוריות", "סיפור המותג", "אתם תחליטו"];

export const STORE_OPTIONS = [
  "מידות",
  "צבעים",
  "חומרים",
  "אורך / גודל",
  "חריטה או הקדשה",
  "הלקוח מעלה קובץ או תמונה",
  "אריזת מתנה",
  "כמות מינימום",
  "הזמנה בהתאמה אישית",
  "אין אפשרויות, מוצר רגיל",
];

const q = (
  step: StepKey,
  name: string,
  type: CustomQ["type"],
  label: string,
  extra: Partial<CustomQ> = {},
): CustomQ => ({ id: `${step}_${name}`, step, type, label, ...extra });

const custom: CustomQ[] = [
  /* ---- הכרות ---- */
  q("biz", "about", "long", "ספרו לנו בקצרה על העסק", {
    example:
      "למשל: אנחנו משפחה שמייצרת נרות סויה בעבודת יד בגליל. מוכרים בעיקר לנשים בגילאי 25 עד 50 שמחפשות מתנות. מה שמייחד אותנו: ריחות טבעיים ואריזה מיוחדת לכל הזמנה.",
    hint: "מה אתם מוכרים, מה מייחד אתכם ולמי המוצרים מיועדים. אפשר להקליט.",
  }),
  q("biz", "links", "list", "קישורים לאתר קיים ולרשתות החברתיות", {
    example: "למשל: instagram.com/השם-שלכם",
    hint: "אם יש. כל קישור בשורה נפרדת, ולחיצה על ״הוספה״ פותחת שורה חדשה.",
  }),

  /* ---- הקטלוג ---- */
  q("catalog", "cats", "cats", "אילו קטגוריות יהיו בחנות?", {
    important: true,
    hint: "הוסיפו קטגוריה אחת בכל פעם, לפי הסדר שתרצו שיופיעו. לכל אחת אפשר להוסיף תתי קטגוריות ותמונה. אפשר להתחיל מכמה.",
  }),
  q("catalog", "home", "single", "מה הכי חשוב להראות בדף הבית?", { options: STORE_HOME }),
  q("catalog", "pages", "multi", "אילו עמודים נוספים תרצו?", {
    hint: "אם לא תסמנו, נבנה את הבסיס: אודות, צור קשר, שאלות נפוצות, משלוחים והחזרות ותקנון.",
    options: STORE_PAGES,
  }),

  /* ---- המוצרים ---- */
  q("products", "count", "single", "בערך כמה מוצרים יהיו בחנות?", {
    options: ["עד 20", "20 עד 100", "100 עד 500", "יותר מ-500", "לא יודע"],
  }),
  q("products", "send", "single", "איך תעבירו לנו את המוצרים?", {
    hint: "אפשר להתחיל מ-10 המוצרים הנמכרים ביותר ולהוסיף את השאר אחר כך.",
    options: [
      "אעלה כאן עכשיו",
      "יש לי חנות קיימת, אשלח קישור",
      "אשלח אחר כך בוואטסאפ",
      "תתחילו עם כמה מוצרים לדוגמה",
    ],
  }),
  q("products", "docs", "docs", "מחירון, אקסל או רשימת מוצרים", {
    hint: "אם יש. תמונות מעלים בשאלה הבאה.",
  }),
  q("products", "photos", "photos", "תמונות של המוצרים", {
    hint: "אפשר לבחור כמה בבת אחת.",
  }),
  q("products", "link", "text", "קישור לחנות קיימת או לתיקייה בדרייב", {
    example: "למשל: drive.google.com/…",
    hint: "אם יש. התמונות והמחירים יילקחו משם.",
  }),
  q("products", "options", "multi", "יש למוצרים אפשרויות בחירה או התאמה אישית?", {
    options: STORE_OPTIONS,
  }),
  q("products", "options_note", "long", "פרטים על האפשרויות", {
    example:
      "למשל: בטבעות יש מידות 5 עד 9, ואפשר לבקש חריטה של עד 10 אותיות. מדריך מידות יצורף לכל מוצר.",
    hint: "מדריך מידות, חריטה, הוראות שימוש, או כל דבר שחשוב שיופיע בזמן הרכישה. אפשר להקליט.",
  }),
  q("products", "stock", "single", "איך עובד המלאי?", {
    options: [
      "כל פריט ייחודי, נמכר ונגמר",
      "יש כמות במלאי לכל מוצר",
      "מייצרים לפי הזמנה, בלי מלאי",
      "חלק כך וחלק כך",
      DK,
    ],
    help: "המלאי קובע מה הלקוח רואה: ״אזל מהמלאי״, ״נשארו 2״, או אפשרות להזמין גם כשאין. אין צורך לדייק עכשיו, אפשר לשנות בכל רגע.",
  }),

  /* ---- הזמנה ומשלוח ---- */
  q("orders", "ship", "multi", "איך המוצרים יגיעו ללקוחות?", {
    options: [
      "משלוח עד הבית בשליח",
      "נקודות איסוף",
      "איסוף עצמי מהעסק",
      "משלוח בדואר",
      "עוד לא החלטתי",
    ],
  }),
  q("orders", "ship_note", "long", "מחירי משלוח וזמני אספקה", {
    example:
      "למשל: משלוח בשליח 35 ש״ח, חינם בקנייה מעל 300 ש״ח. מגיע תוך 3 עד 5 ימי עסקים. איסוף עצמי מרמת גן בתיאום.",
    hint: "למשל: מחיר קבוע, משלוח חינם מעל סכום מסוים, תוך כמה ימים מגיע. אפשר להקליט.",
  }),
  q("orders", "pay", "single", "יש לכם חברת סליקה?", {
    important: true,
    options: ["כן, יש לי", "אין לי עדיין", DK],
    help: "סליקה היא השירות שמאפשר לקבל תשלום בכרטיס אשראי באתר. החברה מעבירה אליכם את הכסף, ובדרך כלל גובה עמלה על כל עסקה. אין צורך להחליט עכשיו: אם אין לכם, נעזור לבחור.",
  }),
  q("orders", "pay_name", "text", "איזו חברת סליקה?", {
    hint: "אם יש לכם.",
    example: "למשל: Cardcom, Meshulam, PayPlus",
  }),
  q("orders", "extras", "multi", "תרצו גם אחד מאלה?", {
    options: ["קופוני הנחה", "מועדון לקוחות", "בקשת הצעת מחיר", "כרטיס מתנה", "אין צורך"],
  }),
  q("orders", "invoice", "single", "איך אתם מפיקים חשבוניות?", {
    options: ["חשבונית ירוקה / מורנינג", "iCount", "תוכנה אחרת", "אין לי עדיין", DK],
  }),
  q("orders", "notify", "single", "איך תרצו לדעת שהתקבלה הזמנה?", {
    options: ["הודעה בוואטסאפ", "אכנס ללוח הניהול ואבדוק", DK],
  }),
  q("orders", "returns", "single", "מדיניות החזרות וביטולים", {
    options: [
      "החזרה וביטול תוך 14 יום, כמו שנהוג",
      "אין החזרה על מוצרים בהתאמה אישית",
      "יש לי מדיניות משלי",
      DK,
    ],
    help: "בקנייה אונליין הלקוח זכאי בדרך כלל לבטל עסקה תוך 14 יום, ויש חריגים, למשל מוצרים בהתאמה אישית. את הנוסח נכין יחד. זה לא ייעוץ משפטי.",
  }),
  q("orders", "returns_note", "long", "תנאים מיוחדים להחזרה או ביטול", {
    example:
      "למשל: החזרה תוך 14 יום במצב חדש ובאריזה המקורית. מוצרים עם חריטה לא ניתנים להחזרה. ההחזרה על חשבון הלקוח.",
    hint: "אם יש. אפשר להקליט.",
  }),

  /* ---- פרטים אחרונים ---- */
  q("contact", "lang", "single", "באיזו שפה יהיה האתר?", {
    options: ["עברית", "עברית ואנגלית", "אחר"],
  }),
];

export const STORE_STEP_ORDER: StepKey[] = [
  "biz",
  "look",
  "inspo",
  "catalog",
  "products",
  "orders",
  "contact",
];

/** the built-in store questionnaire */
export const STORE_FORM: BriefForm = {
  kind: "store",
  order: STORE_STEP_ORDER,
  steps: {
    // the website steps this one doesn't use
    site: { off: true },
    story: { off: true },
    services: { off: true },
    photos: { off: true },
    reviews: { off: true },
    biz: { title: "הכרות", hint: "קצת על העסק. אפשר להקליט במקום להקליד." },
    look: { title: "מראה", hint: "איך תרצו שהחנות תיראה. אם יש לוגו, נשאב ממנו את הצבעים." },
    inspo: { title: "השראה", hint: "חנויות ואתרים שאהבתם, גם מתחומים אחרים, ומה בטוח לא." },
    catalog: { title: "הקטלוג", hint: "איך החנות מסודרת." },
    products: { title: "המוצרים", hint: "מה מוכרים, ואיך נקבל אותם. אפשר להתחיל בקטן." },
    orders: { title: "הזמנה ומשלוח", hint: "מה קורה מהרגע שהלקוח לוחץ ״קנייה״." },
    contact: { title: "פרטים אחרונים", hint: "מה יופיע באתר כדי שלקוחות יוכלו לפנות אליכם." },
  },
  fields: {
    industry: { off: true },
    tagline: { off: true },
    audience: { off: true },
    area: { off: true },
    tone: { off: true },
    competitors: { off: true },
    styleNote: {
      label: "איך אתם מדמיינים את החנות?",
      hint: "תארו חופשי: איך תיראה, איזו תחושה, מה יופיע בדף הבית, אנימציות או רעיונות מיוחדים. אפשר להקליט.",
    },
    sites: {
      label: "אתרים וחנויות שאהבתם",
      hint: "לא חייבים להיות באותו תחום. ליד כל אחד כתבו מה אהבתם בו.",
    },
  },
  custom,
};

/** answer-summary headings, by the step a question belongs to */
export const STORE_STEP_TITLES: Record<string, string> = {
  biz: "הכרות",
  look: "מראה",
  inspo: "השראה",
  catalog: "הקטלוג",
  products: "המוצרים",
  orders: "הזמנה ומשלוח",
  contact: "פרטים אחרונים",
};
