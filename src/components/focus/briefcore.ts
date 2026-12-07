/* ============================================================
 * Website brief — pure helpers shared by the client page,
 * the owner's panel and the server (no DOM, no store).
 * ============================================================ */
import { isCats, parseCats } from "./cats";
import { STORE_STEP_TITLES } from "./storeform";
import type { Brief, BriefAnswers } from "./types";

export const emptyAnswers = (): BriefAnswers => ({
  contactName: "",
  business: "",
  industry: "",
  tagline: "",
  audience: "",
  area: "",
  goals: [],
  mainAction: "",
  pages: [...DEFAULT_PAGES],
  features: [],
  currentSite: "",
  currentNote: "",
  deadline: "",
  about: "",
  years: "",
  highlights: [],
  unique: "",
  stats: "",
  services: [{ name: "", desc: "", price: "" }],
  faq: [{ q: "", a: "" }],
  tone: "",
  competitors: "",
  reviewsLink: "",
  whatsappSame: true,
  domainMode: "",
  custom: [],
  colorMode: "logo",
  colors: [],
  styles: [],
  styleNote: "",
  sites: [{ url: "", note: "" }],
  testimonials: [{ name: "", text: "" }],
  avoid: "",
  noPhotos: false,
  photosLink: "",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  hours: "",
  social: "",
  domain: "",
  notes: "",
});

/** keep only known fields with the right types (the client page is public input) */
export function cleanAnswers(raw: unknown): BriefAnswers {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const base = emptyAnswers();
  const str = (v: unknown, max = 4000) => (typeof v === "string" ? v.slice(0, max) : "");
  const strs = (v: unknown, n: number, max = 80) =>
    Array.isArray(v)
      ? v
          .filter((x) => typeof x === "string")
          .slice(0, n)
          .map((x) => x.slice(0, max))
      : [];
  const out = { ...base } as Record<string, unknown>;
  for (const k of Object.keys(base) as (keyof BriefAnswers)[]) {
    if (typeof base[k] === "string")
      out[k] = str(r[k], k === "about" || k === "notes" ? 8000 : 2000);
  }
  out.goals = strs(r.goals, 12);
  out.pages = Array.isArray(r.pages) ? strs(r.pages, 24) : [...DEFAULT_PAGES];
  out.features = strs(r.features, 24);
  out.highlights = strs(r.highlights, 16);
  out.whatsappSame = r.whatsappSame === undefined ? true : !!r.whatsappSame;
  out.domainMode = r.domainMode === "have" || r.domainMode === "need" ? r.domainMode : "";
  out.custom = (Array.isArray(r.custom) ? r.custom : [])
    .filter((c: Record<string, unknown>) => c && typeof c.id === "string")
    .slice(0, 60)
    .map((c: Record<string, unknown>) => ({
      id: str(c.id, 40),
      label: str(c.label, 200),
      value: Array.isArray(c.value) ? strs(c.value, 40, 1200) : str(c.value, 4000),
    }));
  out.faq = (Array.isArray(r.faq) ? r.faq : [])
    .slice(0, 30)
    .map((s: Record<string, unknown>) => ({ q: str(s?.q, 500), a: str(s?.a, 2000) }));
  out.styles = strs(r.styles, 12);
  out.colors = strs(r.colors, 8, 9).filter((c) => /^#[0-9a-f]{6}$/i.test(c));
  out.colorMode = ["logo", "custom", "you"].includes(r.colorMode as string) ? r.colorMode : "logo";
  out.noPhotos = !!r.noPhotos;
  out.services = (Array.isArray(r.services) ? r.services : [])
    .slice(0, 30)
    .map((s: Record<string, unknown>) => ({
      name: str(s?.name, 200),
      desc: str(s?.desc, 1500),
      price: str(s?.price, 120),
    }));
  out.sites = (Array.isArray(r.sites) ? r.sites : [])
    .slice(0, 10)
    .map((s: Record<string, unknown>) => ({ url: str(s?.url, 500), note: str(s?.note, 1000) }));
  out.testimonials = (Array.isArray(r.testimonials) ? r.testimonials : [])
    .slice(0, 30)
    .map((s: Record<string, unknown>) => ({ name: str(s?.name, 200), text: str(s?.text, 3000) }));
  return out as unknown as BriefAnswers;
}

/* ---------------- options shown to the client ---------------- */
export const DEFAULT_PAGES = ["דף הבית", "אודות", "שירותים", "צור קשר"];

/** the one action the site is built around */
export const ACTIONS = [
  "שיתקשרו אליי",
  "שישלחו וואטסאפ",
  "שישאירו פרטים",
  "שיקבעו תור / פגישה",
  "שיקנו באתר",
  "שיגיעו לעסק",
  "שיתרשמו מהעבודות",
];

export const PAGES = [
  "דף הבית",
  "אודות",
  "שירותים",
  "גלריה / עבודות",
  "המלצות",
  "שאלות נפוצות",
  "מחירון",
  "בלוג / מאמרים",
  "חנות",
  "צור קשר",
  "הכל בעמוד אחד",
];

export const FEATURES = [
  "טופס השארת פרטים",
  "כפתור וואטסאפ צף",
  "קביעת תורים אונליין",
  "תשלום באתר",
  "מפה והגעה",
  "הרשמה לניוזלטר",
  "גרסה באנגלית",
  "סרטון",
  "אזור אישי ללקוחות",
];

export const DEADLINES = ["כמה שיותר מהר", "תוך חודש", "תוך חודשיים", "אין לחץ"];

export const HIGHLIGHTS = [
  "יחס אישי",
  "ניסיון רב",
  "זמינות גבוהה",
  "מחירים הוגנים",
  "איכות ודיוק",
  "עמידה בזמנים",
  "אחריות",
  "פתרון מקצה לקצה",
  "יצירתיות",
  "מומחיות בנישה",
];

export const TONES: { v: string; d: string }[] = [
  { v: "בגובה העיניים", d: "פשוט, ישיר, כמו שיחה" },
  { v: "מקצועי ורשמי", d: "אמין, מדויק, בלי סלנג" },
  { v: "חם ואישי", d: "מספר סיפור, מרגיש קרוב" },
  { v: "קליל עם הומור", d: "שנון, אנרגטי" },
];

/** old briefs only */
export const GOALS = [
  "שיתקשרו / ישאירו פרטים",
  "קביעת תור או פגישה",
  "מכירה אונליין",
  "להציג עבודות / תיק עבודות",
  "תדמית ואמינות",
  "מידע ללקוחות קיימים",
];

export const STYLES: { v: string; d: string; sw: string[] }[] = [
  { v: "מודרני ונקי", d: "הרבה אוויר, קווים חדים", sw: ["#ffffff", "#0f172a", "#3b82f6"] },
  { v: "יוקרתי ואלגנטי", d: "כהה, זהב, טיפוגרפיה עדינה", sw: ["#111111", "#c8a96a", "#f5f0e6"] },
  { v: "חם ומשפחתי", d: "צבעי אדמה, תחושה אישית", sw: ["#fbf3e8", "#c2703d", "#4a3426"] },
  { v: "צבעוני ושמח", d: "אנרגטי, נועז, בולט", sw: ["#ffd23f", "#ee4266", "#3bceac"] },
  { v: "מינימליסטי", d: "מעט אלמנטים, הרבה לבן", sw: ["#fafafa", "#e5e5e5", "#171717"] },
  { v: "מקצועי ורציני", d: "אמין, מסודר, שמרני", sw: ["#0b2545", "#f4f6f8", "#8da9c4"] },
  { v: "טבעי ורגוע", d: "ירוקים, רכות, שלווה", sw: ["#eef3ea", "#6b8f71", "#2f3e2f"] },
  { v: "טכנולוגי וחדשני", d: "כהה, ניאון, עתידני", sw: ["#0a0a1a", "#7c3aed", "#22d3ee"] },
];

/* ---------------- colors ---------------- */
const hex2 = (n: number) =>
  Math.round(Math.max(0, Math.min(255, n)))
    .toString(16)
    .padStart(2, "0");
export const toHex = (r: number, g: number, b: number) => `#${hex2(r)}${hex2(g)}${hex2(b)}`;
export const fromHex = (h: string): [number, number, number] => {
  const n = parseInt(h.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const lum = (h: string) => {
  const [r, g, b] = fromHex(h).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** black or white text on top of a color */
export const inkOn = (h: string) => (lum(h) > 0.45 ? "#111827" : "#ffffff");
const sat = (r: number, g: number, b: number) => {
  const mx = Math.max(r, g, b),
    mn = Math.min(r, g, b);
  return mx === 0 ? 0 : (mx - mn) / mx;
};
/** the most "brand-like" color in a palette: saturated, not too light or dark */
export function accentOf(colors: string[]): string | null {
  let best: string | null = null,
    score = -1;
  // earlier = more dominant in the logo, so it gets a head start
  for (const [i, c] of colors.entries()) {
    const [r, g, b] = fromHex(c);
    const L = lum(c);
    const s = sat(r, g, b) * (L > 0.85 ? 0.2 : L < 0.02 ? 0.3 : 1) * (1 - Math.min(i, 4) * 0.12);
    if (s > score) {
      score = s;
      best = c;
    }
  }
  return score > 0.25 ? best : null;
}

/**
 * Dominant colors of a logo from raw RGBA pixels (a small canvas is plenty).
 * Ignores transparency and the white background; near-black stays if it's a real part of the mark.
 */
export function extractPalette(px: ArrayLike<number>, max = 5): string[] {
  const buckets = new Map<number, { n: number; r: number; g: number; b: number }>();
  let total = 0;
  for (let i = 0; i + 3 < px.length; i += 4) {
    const a = px[i + 3];
    if (a < 128) continue;
    const r = px[i],
      g = px[i + 1],
      b = px[i + 2];
    if (r > 238 && g > 238 && b > 238) continue; // background white
    total++;
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    const bk = buckets.get(key) || { n: 0, r: 0, g: 0, b: 0 };
    bk.n++;
    bk.r += r;
    bk.g += g;
    bk.b += b;
    buckets.set(key, bk);
  }
  if (!total) return [];
  const cols = [...buckets.values()]
    .map((k) => ({ n: k.n, r: k.r / k.n, g: k.g / k.n, b: k.b / k.n }))
    .sort((a, b) => b.n - a.n);
  // merge near-identical shades (anti-aliasing produces many)
  const merged: typeof cols = [];
  for (const c of cols) {
    const m = merged.find((x) => Math.hypot(x.r - c.r, x.g - c.g, x.b - c.b) < 60);
    if (m) m.n += c.n;
    else merged.push({ ...c });
  }
  return merged
    .filter((c) => c.n / total > 0.02)
    .map((c) => ({ ...c, w: (c.n / total) * (0.35 + sat(c.r, c.g, c.b)) }))
    .sort((a, b) => b.w - a.w)
    .slice(0, max)
    .map((c) => toHex(c.r, c.g, c.b));
}

/* ---------------- summary / AI prompt ---------------- */
const line = (label: string, v: string | undefined) =>
  v && v.trim() ? `- **${label}:** ${v.trim()}\n` : "";

type BriefLike = Pick<Brief, "client" | "business" | "answers" | "files"> & {
  kind?: Brief["kind"];
};

const hasValue = (v: string | string[]) =>
  Array.isArray(v)
    ? isCats(v)
      ? parseCats(v).some((c) => c.n.trim())
      : v.some((x) => x.trim())
    : !!v.trim();
const valueText = (v: string | string[]) => {
  if (!Array.isArray(v)) return v.trim();
  if (isCats(v))
    return parseCats(v)
      .filter((c) => c.n.trim())
      .map((c) => {
        const subs = c.s.map((x) => x.trim()).filter(Boolean);
        return `\n  - ${c.n.trim()}${subs.length ? ` (תתי קטגוריות: ${subs.join(", ")})` : ""}${c.i ? " [יש תמונה]" : ""}`;
      })
      .join("");
  return v
    .map((x) => x.trim())
    .filter(Boolean)
    .join(", ");
};

/** the answers to a step's own questions ("catalog_cats" → catalog), as markdown lines */
function customLines(a: BriefAnswers, step: string): string {
  let md = "";
  for (const c of a.custom || []) {
    if (!c.id.startsWith(`${step}_`) || !hasValue(c.value)) continue;
    const v = valueText(c.value);
    md += v.includes("\n") ? `- **${c.label}:**\n${v}\n` : `- **${c.label}:** ${v}\n`;
  }
  return md;
}

/** the online-store questionnaire, grouped like the questionnaire's steps */
function storeMarkdown(b: BriefLike): string {
  const a = { ...emptyAnswers(), ...(b.answers || {}) };
  const files = b.files || [];
  const logo = files.filter((f) => f.kind === "logo");
  const imgs = files.filter((f) => f.kind === "image" && !(f.q || "").startsWith("catalog_"));
  const docs = files.filter((f) => f.kind === "doc");
  const audio = files.filter((f) => f.kind === "audio");
  const sites = a.sites.filter((s) => s.url.trim());
  const name = a.business || b.business || b.client;
  const whatsapp =
    a.whatsappSame && !a.whatsapp.trim() ? a.phone && `${a.phone} (כמו הטלפון)` : a.whatsapp;
  const sec = (title: string, body: string) => (body ? `\n## ${title}\n${body}` : "");
  let md = `# אפיון חנות אונליין — ${name}\n`;
  md += sec(
    STORE_STEP_TITLES.biz,
    line("שם העסק", name) + line("איש קשר", a.contactName || b.client) + customLines(a, "biz"),
  );
  md += sec(
    STORE_STEP_TITLES.look,
    line(
      "צבעים",
      a.colorMode === "you"
        ? "הלקוח משאיר לנו לבחור"
        : a.colors.length
          ? `${a.colors.join(", ")}${a.colorMode === "logo" ? " (נלקחו מהלוגו)" : ""}`
          : "",
    ) +
      line("סגנון", a.styles.join(", ")) +
      line("איך הלקוח מדמיין את החנות", a.styleNote) +
      line(
        "לוגו",
        logo.length ? `${logo.map((f) => f.name).join(", ")} (בקובץ ה-ZIP)` : "אין לוגו",
      ) +
      customLines(a, "look"),
  );
  let inspo = "";
  for (const s of sites)
    inspo += `- ${s.url.trim()}${s.note.trim() ? ` — ${s.note.trim()}` : ""}\n`;
  inspo += line("מה לא לעשות", a.avoid) + customLines(a, "inspo");
  md += sec(STORE_STEP_TITLES.inspo, inspo);
  const catImgs = files.filter((f) => f.kind === "image" && (f.q || "").startsWith("catalog_"));
  md += sec(
    STORE_STEP_TITLES.catalog,
    customLines(a, "catalog") +
      (catImgs.length
        ? `- ${catImgs.length} תמונות קטגוריות בקובץ ה-ZIP (תיקיית categories)\n`
        : ""),
  );
  let prod = customLines(a, "products");
  if (docs.length) prod += `- ${docs.length} קבצי מוצרים/מחירון בקובץ ה-ZIP (תיקיית docs)\n`;
  if (imgs.length) prod += `- ${imgs.length} תמונות בקובץ ה-ZIP (תיקיית images)\n`;
  const rec = audio.length
    ? `\n_הלקוח הקליט ${audio.length} הקלטות. הטקסט שלהן כבר בתשובות, והקבצים עצמם בתיקיית audio ב-ZIP._\n`
    : "";
  md += sec(STORE_STEP_TITLES.products, prod);
  md += sec(STORE_STEP_TITLES.orders, customLines(a, "orders"));
  md += sec(
    STORE_STEP_TITLES.contact,
    line("טלפון", a.phone) +
      line("וואטסאפ", whatsapp) +
      line("מייל", a.email) +
      line("כתובת", a.address) +
      line("שעות פעילות", a.hours) +
      line("רשתות חברתיות", a.social) +
      line(
        "דומיין",
        a.domain.trim() || (a.domainMode === "need" ? "אין עדיין — צריך לעזור לבחור ולרכוש" : ""),
      ) +
      customLines(a, "contact"),
  );
  // questions the owner added later
  const known = Object.keys(STORE_STEP_TITLES).map((k) => `${k}_`);
  const extra = (a.custom || []).filter(
    (c) => !known.some((k) => c.id.startsWith(k)) && hasValue(c.value),
  );
  if (extra.length) {
    let body = "";
    for (const c of extra) body += `- **${c.label}:** ${valueText(c.value)}\n`;
    md += sec("שאלות נוספות", body);
  }
  md += rec;
  if (a.notes.trim()) md += `\n## הערות נוספות\n${a.notes.trim()}\n`;
  return md;
}

export function briefMarkdown(b: BriefLike): string {
  if (b.kind === "store") return storeMarkdown(b);
  const a = { ...emptyAnswers(), ...(b.answers || {}) };
  const name = a.business || b.business || b.client;
  const files = b.files || [];
  const logo = files.filter((f) => f.kind === "logo");
  const imgs = files.filter((f) => f.kind === "image");
  const reviewShots = files.filter((f) => f.kind === "review");
  const reviews = a.testimonials.filter((t) => t.text.trim());
  const services = a.services.filter((s) => s.name.trim() || s.desc.trim());
  const faq = (a.faq || []).filter((f) => f.q.trim());
  const sites = a.sites.filter((s) => s.url.trim());
  const whatsapp =
    a.whatsappSame && !a.whatsapp.trim() ? a.phone && `${a.phone} (כמו הטלפון)` : a.whatsapp;
  let md = `# אפיון אתר — ${name}\n\n`;
  md += `## העסק\n`;
  md += line("שם העסק", name);
  md += line("איש קשר", a.contactName || b.client);
  md += line("תחום", a.industry);
  md += line("במשפט אחד", a.tagline);
  md += line("קהל היעד", a.audience);
  md += line("אזור שירות", a.area);

  const site =
    line("הפעולה העיקרית שהגולש צריך לעשות", a.mainAction) +
    line("עמודים", a.pages.join(", ")) +
    line("פיצ'רים", a.features.join(", ")) +
    line("מטרות", a.goals.join(", ")) +
    line("אתר קיים", a.currentSite) +
    line("מה לא עובד באתר הקיים", a.currentNote) +
    line("לוח זמנים", a.deadline);
  if (site) md += `\n## האתר\n${site}`;

  if (a.about.trim()) md += `\n## אודות (כפי שהלקוח כתב)\n${a.about.trim()}\n`;
  const plus =
    line("שנים בתחום", a.years) +
    line("חוזקות", a.highlights.join(", ")) +
    line("מה מייחד אותם", a.unique) +
    line("מספרים להבליט", a.stats);
  if (plus) md += `\n## למה לבחור בהם\n${plus}`;
  if (services.length) {
    md += `\n## שירותים / מוצרים\n`;
    for (const s of services)
      md += `- **${s.name.trim() || "ללא שם"}**${s.price?.trim() ? ` (${s.price.trim()})` : ""}${s.desc.trim() ? ` — ${s.desc.trim()}` : ""}\n`;
  }
  if (faq.length) {
    md += `\n## שאלות שלקוחות שואלים\n`;
    for (const f of faq) md += `- **${f.q.trim()}**${f.a.trim() ? `\n  ${f.a.trim()}` : ""}\n`;
  }
  md += `\n## מראה ותחושה\n`;
  md += line(
    "צבעים",
    a.colorMode === "you"
      ? "הלקוח משאיר לנו לבחור"
      : a.colors.length
        ? `${a.colors.join(", ")}${a.colorMode === "logo" ? " (נלקחו מהלוגו)" : ""}`
        : "",
  );
  md += line("סגנון", a.styles.join(", "));
  md += line("טון כתיבה", a.tone);
  md += line("הערות על הסגנון", a.styleNote);
  md += line(
    "לוגו",
    logo.length ? logo.map((f) => f.name).join(", ") + " (בקובץ ה-ZIP)" : "אין לוגו",
  );
  if (sites.length || a.avoid.trim() || a.competitors.trim()) {
    md += `\n## השראה\n`;
    for (const s of sites) md += `- ${s.url.trim()}${s.note.trim() ? ` — ${s.note.trim()}` : ""}\n`;
    md += line("מתחרים", a.competitors);
    md += line("מה לא לעשות", a.avoid);
  }
  md += `\n## תמונות\n`;
  md += imgs.length
    ? `- ${imgs.length} תמונות בקובץ ה-ZIP (תיקיית images)\n`
    : a.noPhotos
      ? "- אין תמונות — להשתמש בתמונות סטוק איכותיות שמתאימות לתחום\n"
      : "- לא הועלו תמונות\n";
  md += line("קישור לתמונות נוספות", a.photosLink);
  if (reviews.length || reviewShots.length || a.reviewsLink.trim()) {
    md += `\n## המלצות לקוחות\n`;
    for (const t of reviews)
      md += `- "${t.text.trim()}"${t.name.trim() ? ` — ${t.name.trim()}` : ""}\n`;
    if (reviewShots.length)
      md += `- ${reviewShots.length} צילומי מסך של המלצות בקובץ ה-ZIP (תיקיית reviews)\n`;
    md += line("ביקורות בגוגל / פייסבוק", a.reviewsLink);
  }
  md += `\n## פרטי קשר לאתר\n`;
  md += line("טלפון", a.phone);
  md += line("וואטסאפ", whatsapp);
  md += line("מייל", a.email);
  md += line("כתובת", a.address);
  md += line("שעות פעילות", a.hours);
  md += line("רשתות חברתיות", a.social);
  md += line(
    "דומיין",
    a.domain.trim() || (a.domainMode === "need" ? "אין עדיין — צריך לעזור לבחור ולרכוש" : ""),
  );
  const extra = (a.custom || []).filter((c) =>
    Array.isArray(c.value) ? c.value.length : c.value.trim(),
  );
  if (extra.length) {
    md += `\n## שאלות נוספות\n`;
    for (const c of extra) {
      const v = Array.isArray(c.value) ? c.value.join(", ") : c.value.trim();
      md += v.includes("\n") ? `- **${c.label}:**\n${v}\n` : `- **${c.label}:** ${v}\n`;
    }
  }
  if (a.notes.trim()) md += `\n## הערות נוספות\n${a.notes.trim()}\n`;
  return md;
}

/** a ready-to-paste prompt for Claude / ChatGPT */
export function briefPrompt(b: BriefLike): string {
  if (b.kind === "store")
    return `אתה מעצב ומפתח חנויות אונליין בכיר וקופירייטר מנוסה בעברית.
לפניך אפיון שהלקוח מילא בעצמו. הוא כתב בחופשיות ובחלק מהשאלות דיבר (תמלול), ולכן הניסוח לא סופי. חלק מהשאלות נשארו ריקות בכוונה, ו"לא יודע, תעזרו לי" פירושו שההחלטה אצלך, עם המלצה קצרה.
המשימה:
1. לבנות את מבנה החנות: דף הבית, עמודי קטגוריות, עמוד מוצר, עגלה ותשלום, ועמודי המידע שהלקוח ביקש.
2. ללטש את הטקסטים לשפה שיווקית, קצרה ובגובה העיניים, בלי להמציא עובדות, מוצרים או מחירים.
3. לנסח בהתאם לתשובות: משלוחים, החזרות וביטולים, שאלות נפוצות ותקנון, כטיוטה בלבד. אין בזה ייעוץ משפטי ויש להציע ללקוח לבדוק אותה.
4. להתאים את עמוד המוצר לאפשרויות שהלקוח ציין (מידות, התאמה אישית, העלאת קובץ ועוד) ולאופן ניהול המלאי.
5. להגדיר שפה עיצובית: פלטת צבעים (HEX), טיפוגרפיה בעברית ותחושה כללית, לפי הסגנון, הצבעים וההשראה שהלקוח נתן.
6. לרשום בסוף רשימה קצרה של מה שחסר כדי לעלות לאוויר (מוצרים, תמונות, פרטי סליקה וחשבוניות).
החנות פועלת על Brainerce: קטלוג, מלאי, משלוחים, תשלום והזמנות מנוהלים שם, והאתר הוא החזית שמתחברת אליו. כדאי להתחיל מהקטגוריות והמוצרים.
האתר בעברית, מימין לשמאל, מותאם קודם כל לנייד.

${briefMarkdown(b)}`;
  return `אתה מעצב ומפתח אתרים בכיר וקופירייטר מנוסה בעברית.
לפניך אפיון שהלקוח מילא בעצמו. הוא כתב בחופשיות ולא בנוסח סופי — המשימה שלך:
1. ללטש את כל הטקסטים לשפה שיווקית, קצרה ובגובה העיניים, בלי להמציא עובדות.
2. לבנות מבנה עמודים לפי העמודים שהלקוח ביקש, ומבנה לכל עמוד (Hero, אודות, שירותים, המלצות, שאלות נפוצות, צור קשר וכו').
3. לכתוב את כל התוכן הסופי לאתר: כותרות, תתי-כותרות, טקסטים, שאלות נפוצות וקריאות לפעולה — כולן מכוונות לפעולה העיקרית שהלקוח בחר, ובטון הכתיבה שבחר.
4. לשלב את התחום ואזור השירות בכותרות ובטקסטים באופן טבעי (קידום אורגני מקומי), ולהציע כותרת (title) ותיאור (meta description) לכל עמוד.
5. להגדיר שפה עיצובית: פלטת צבעים (עם קודי HEX), טיפוגרפיה בעברית, ותחושה כללית — לפי הצבעים והסגנון שהלקוח בחר.
האתר בעברית, מימין לשמאל, מותאם קודם כל לנייד.

${briefMarkdown(b)}`;
}

/* ---------------- ZIP (store only — photos are already compressed) ---------------- */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
export function crc32(d: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < d.length; i++) c = CRC_TABLE[(c ^ d[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function makeZip(files: { name: string; data: Uint8Array }[]): Uint8Array {
  const enc = new TextEncoder();
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const locals: Uint8Array[] = [];
  const centrals: Uint8Array[] = [];
  let offset = 0;
  const used = new Set<string>();
  for (const f of files) {
    // unique names inside the archive
    let name = f.name.replace(/^\/+/, "");
    if (used.has(name)) {
      const dot = name.lastIndexOf(".");
      let i = 2;
      while (
        used.has(`${dot > 0 ? name.slice(0, dot) : name}-${i}${dot > 0 ? name.slice(dot) : ""}`)
      )
        i++;
      name = `${dot > 0 ? name.slice(0, dot) : name}-${i}${dot > 0 ? name.slice(dot) : ""}`;
    }
    used.add(name);
    const nm = enc.encode(name);
    const crc = crc32(f.data);
    const size = f.data.length;
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true);
    lh.setUint16(4, 20, true);
    lh.setUint16(6, 0x0800, true); // UTF-8 names
    lh.setUint16(8, 0, true); // stored
    lh.setUint16(10, dosTime, true);
    lh.setUint16(12, dosDate, true);
    lh.setUint32(14, crc, true);
    lh.setUint32(18, size, true);
    lh.setUint32(22, size, true);
    lh.setUint16(26, nm.length, true);
    lh.setUint16(28, 0, true);
    locals.push(new Uint8Array(lh.buffer), nm, f.data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true);
    ch.setUint16(4, 20, true);
    ch.setUint16(6, 20, true);
    ch.setUint16(8, 0x0800, true);
    ch.setUint16(10, 0, true);
    ch.setUint16(12, dosTime, true);
    ch.setUint16(14, dosDate, true);
    ch.setUint32(16, crc, true);
    ch.setUint32(20, size, true);
    ch.setUint32(24, size, true);
    ch.setUint16(28, nm.length, true);
    ch.setUint32(42, offset, true);
    centrals.push(new Uint8Array(ch.buffer), nm);
    offset += 30 + nm.length + size;
  }
  const cdSize = centrals.reduce((s, p) => s + p.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, cdSize, true);
  end.setUint32(16, offset, true);
  const parts = [...locals, ...centrals, new Uint8Array(end.buffer)];
  const out = new Uint8Array(parts.reduce((s, p) => s + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

/** a long, unguessable id for the public link */
export function briefId(): string {
  const abc = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(18);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => abc[b % abc.length]).join("");
}

/** how much of the questionnaire is filled (0–1), for the owner's list */
export function briefProgress(a?: BriefAnswers, kind?: Brief["kind"]): number {
  if (!a) return 0;
  if (kind === "store") {
    const got = (id: string) => (a.custom || []).some((c) => c.id === id && hasValue(c.value));
    const checks = [
      a.business,
      got("biz_about"),
      a.colorMode === "you" || a.colors.length > 0 || a.styles.length > 0 || a.styleNote,
      a.sites.some((s) => s.url.trim()) || a.avoid,
      got("catalog_cats"),
      got("products_count") || got("products_send") || got("products_link"),
      got("orders_ship") || got("orders_pay"),
      a.phone || a.email || a.whatsapp,
    ];
    return checks.filter(Boolean).length / checks.length;
  }
  const checks = [
    a.business,
    a.tagline || a.industry,
    a.mainAction || a.goals.length,
    a.about,
    a.services.some((s) => s.name.trim()),
    a.colorMode === "you" || a.colors.length > 0,
    a.styles.length > 0,
    a.sites.some((s) => s.url.trim()) || a.avoid,
    a.phone || a.email || a.whatsapp,
  ];
  return checks.filter(Boolean).length / checks.length;
}
