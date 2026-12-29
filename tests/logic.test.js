const test = require("node:test");
const assert = require("node:assert/strict");
const L = require("../src/logic.js");

test("normalizeUrl adds https and keeps mailto/tel", () => {
  assert.equal(L.normalizeUrl("example.com"), "https://example.com");
  assert.equal(L.normalizeUrl("https://example.com"), "https://example.com");
  assert.equal(L.normalizeUrl("mailto:a@b.com"), "mailto:a@b.com");
  assert.equal(L.normalizeUrl(""), "");
});
test("isValidUrl rejects junk", () => {
  assert.equal(L.isValidUrl("example.com"), true);
  assert.equal(L.isValidUrl("not a url"), false);
  assert.equal(L.isValidUrl(""), false);
});
test("cleanLinks drops invalid and empty rows", () => {
  const out = L.cleanLinks([{ label: "Site", url: "example.com" }, { label: "", url: "example.com" }, { label: "Bad", url: "nope" }]);
  assert.deepEqual(out, [{ label: "Site", url: "https://example.com" }]);
});
test("slugify makes a safe file name", () => {
  assert.equal(L.slugify("Rishi Singh!"), "rishi-singh");
  assert.equal(L.slugify(""), "my-links");
});
test("completeness scores a full profile 100", () => {
  const r = L.completeness({ name: "Rishi", handle: "itsmerishisingh", bio: "Full stack developer building RAZY.", theme: "paper",
    links: [{ label: "A", url: "a.com" }, { label: "B", url: "b.com" }, { label: "C", url: "c.com" }] });
  assert.equal(r.score, 100); assert.deepEqual(r.missing, []);
});
test("generateHtml escapes user text and includes only valid links", () => {
  const html = L.generateHtml({ name: "<script>x</script>", handle: "@razy", bio: "Hello & welcome", theme: "ink",
    links: [{ label: "Portfolio", url: "www.razy.dpdns.org" }, { label: "Bad", url: "nope" }] });
  assert.ok(html.includes("&lt;script&gt;"));
  assert.ok(!html.includes("<script>x"));
  assert.ok(html.includes('href="https://www.razy.dpdns.org"'));
  assert.ok(!html.includes(">Bad<"));
  assert.ok(html.includes("Hello &amp; welcome"));
});
