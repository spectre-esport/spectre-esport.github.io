// node test_site.js
const assert = require("node:assert");
const { lienDiscord, lienWeb, issue, bilan, prochains } = require("./site.js");

assert.deepStrictEqual(prochains([
  { date: "2026-12-12T20:00-05:00", adversaire: "B" },
  { date: "2026-12-05T10:00-05:00", adversaire: "A" }, // commencé depuis deux heures : encore affiché
  { date: "2026-12-04T20:00-05:00", adversaire: "passé" },
], Date.parse("2026-12-05T12:00-05:00")).map((match) => match.adversaire), ["A", "B"]);

assert.strictEqual(lienWeb("https://exemple.com/page?a=1"), "https://exemple.com/page?a=1");
for (const refuse of ["", undefined, "http://exemple.com", "javascript:alert(1)", "https://", "https://exemple.com/a b"]) {
  assert.strictEqual(lienWeb(refuse), null, String(refuse));
}

assert.strictEqual(lienDiscord("https://discord.gg/abc-123"), "https://discord.gg/abc-123");
for (const refuse of ["", undefined, "javascript:alert(1)", "https://exemple.com/x", "https://discord.gg/",
  "https://discord.gg.exemple.com/x"]) {
  assert.strictEqual(lienDiscord(refuse), null, String(refuse));
}

assert.strictEqual(issue({ nous: 2, eux: 1 }), "Victoire");
assert.strictEqual(issue({ nous: "9", eux: "10" }), "Défaite");
assert.strictEqual(issue({ nous: 1, eux: 1 }), "Égalité");
assert.strictEqual(bilan([{ nous: 2, eux: 0 }, { nous: 3, eux: 1 }, { nous: 0, eux: 2 }]),
  "2 victoires, 1 défaite, 0 égalité");

console.log("Tests du site : OK");
