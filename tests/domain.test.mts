import test from "node:test";
import assert from "node:assert/strict";

const { briefLink } = await import("../src/components/focus/briefs.tsx");

test("brief sharing uses the current public domain", () => {
  assert.equal(briefLink("brief-123"), "https://rimonz.lovable.app/b/brief-123");
});
