const test = require("node:test");
const assert = require("node:assert/strict");
const { price } = require("../src/price");

test("shows pence as pounds", () => {
  assert.equal(price(2400), "£24.00");
});

test("keeps the trailing zero", () => {
  assert.equal(price(950), "£9.50");
});
