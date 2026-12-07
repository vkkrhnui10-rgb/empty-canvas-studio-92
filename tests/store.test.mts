// Online-store questionnaire — the form preset, the summary, recordings and files
import test from "node:test";
import assert from "node:assert/strict";

const F = "../src/components/focus";
const { STORE_FORM, STORE_STEP_ORDER, STORE_STEP_TITLES } = await import(`${F}/storeform.ts`);
const { resolveForm, cleanForm, isCustomized } = await import(`${F}/briefform.ts`);
const { catsValue, parseCats, isCats } = await import(`${F}/cats.ts`);
const { briefMarkdown, briefPrompt, briefProgress, cleanAnswers, emptyAnswers } = await import(
  `${F}/briefcore.ts`
);

const answers = (custom: { id: string; label: string; value: string | string[] }[]) => ({
  ...emptyAnswers(),
  business: "חנות הדוגמה",
  custom,
});

test("the store form shows only the store steps, in order", () => {
  const R = resolveForm(cleanForm(STORE_FORM));
  assert.equal(R.store, true);
  assert.deepEqual(
    R.steps.map((s: { k: string }) => s.k),
    STORE_STEP_ORDER,
  );
});

test("the website form is unchanged by the store steps", () => {
  const R = resolveForm(undefined);
  assert.equal(R.store, false);
  const keys = R.steps.map((s: { k: string }) => s.k);
  for (const k of ["catalog", "products", "orders"]) assert.ok(!keys.includes(k));
  assert.ok(keys.includes("services"));
});

test("every store question belongs to a step that exists, with a unique id", () => {
  const ids = new Set<string>();
  for (const q of STORE_FORM.custom) {
    assert.ok(!ids.has(q.id), q.id);
    ids.add(q.id);
    assert.ok(q.id.startsWith(`${q.step}_`), q.id);
    assert.ok(STORE_STEP_TITLES[q.step], q.step);
  }
});

test("no email option for order notifications, and the new questions exist", () => {
  const byId = (id: string) => STORE_FORM.custom.find((q: { id: string }) => q.id === id);
  assert.ok(!byId("orders_notify").options.some((o: string) => /מייל|אימייל|דוא/.test(o)));
  for (const id of ["products_stock", "orders_pay", "orders_returns"])
    assert.ok(byId(id)?.help, `${id} has an explanation`);
  assert.ok(byId("orders_pay_name"));
  assert.equal(byId("products_upload"), undefined, "no 'client uploads products himself' question");
});

test("the built-in store form counts as not customized", () => {
  assert.equal(isCustomized(cleanForm(STORE_FORM), STORE_FORM), false);
  assert.equal(isCustomized({ ...cleanForm(STORE_FORM), intro: "היי" }, STORE_FORM), true);
});

test("summary groups answers by step and mentions the recordings", () => {
  const b = {
    kind: "store",
    client: "דנה",
    business: "חנות הדוגמה",
    answers: answers([
      { id: "catalog_cats", label: "קטגוריות", value: "תכשיטים" },
      { id: "products_stock", label: "איך עובד המלאי?", value: "יש כמות במלאי לכל מוצר" },
      { id: "orders_pay", label: "יש לכם חברת סליקה?", value: "אין לי עדיין" },
    ]),
    files: [
      {
        path: "u/b/audio/x.webm",
        name: "catalog_cats-1.webm",
        kind: "audio",
        size: 5,
        type: "audio/webm",
        q: "catalog_cats",
      },
      { path: "u/b/doc/y.xlsx", name: "מחירון.xlsx", kind: "doc", size: 5, type: "" },
    ],
  };
  const md = briefMarkdown(b);
  assert.match(md, /אפיון חנות אונליין/);
  assert.match(md, /## הקטלוג[\s\S]*תכשיטים/);
  assert.match(md, /## המוצרים[\s\S]*יש כמות במלאי/);
  assert.match(md, /## הזמנה ומשלוח[\s\S]*אין לי עדיין/);
  assert.match(md, /הקליט 1 הקלטות/);
  assert.match(md, /audio/);
  assert.match(briefPrompt(b), /חנות/);
});

test("progress for an empty store questionnaire is 0 and grows with answers", () => {
  const empty = briefProgress(emptyAnswers(), "store");
  const some = briefProgress(
    answers([{ id: "products_count", label: "כמה", value: "עד 20" }]),
    "store",
  );
  assert.equal(empty, 0);
  assert.ok(some > 0);
});

test("answers keep the recording-less custom answers, trimmed to the limit", () => {
  const many = Array.from({ length: 90 }, (_, i) => ({ id: `x_${i}`, label: "l", value: "v" }));
  const a = cleanAnswers({ custom: many });
  assert.ok(a.custom.length <= 60);
});

test("categories: sub-categories and a picture travel in the answer and read well in the summary", () => {
  const v = catsValue([
    { n: "שמלות", s: ["ארוכות", "קצרות"], i: "u/b/image/a.jpg" },
    { n: "", s: [] },
    { n: "תיקים", s: [] },
  ]);
  assert.ok(isCats(v));
  assert.equal(parseCats(v)[0].s.length, 2);
  const a = cleanAnswers({ custom: [{ id: "catalog_cats", label: "קטגוריות", value: v }] });
  assert.equal(parseCats(a.custom[0].value).length, 3, "survives cleaning");
  const md = briefMarkdown({
    kind: "store",
    client: "x",
    business: "x",
    answers: { ...emptyAnswers(), custom: a.custom },
    files: [
      {
        path: "u/b/image/a.jpg",
        name: "a.jpg",
        kind: "image",
        size: 1,
        type: "",
        q: "catalog_cats",
      },
    ],
  });
  assert.match(md, /שמלות \(תתי קטגוריות: ארוכות, קצרות\)/);
  assert.match(md, /- תיקים/);
  assert.match(md, /תיקיית categories/);
  assert.ok(!md.includes('{"n"'));
});
