const test = require("node:test");
const assert = require("node:assert/strict");
const { subtotal, delivery, total } = require("../src/basket");

const mug = { name: "Stoneware mug", pence: 1200, quantity: 2 };
const board = { name: "Oak chopping board", pence: 2400, quantity: 1 };

test("adds up quantities", () => {
  assert.equal(subtotal([mug, board]), 4800);
});

test("charges delivery under £50", () => {
  assert.equal(total([mug, board]), 5295);
});

test("delivers free from £50", () => {
  assert.equal(delivery([{ ...board, pence: 5000 }]), 0);
});
