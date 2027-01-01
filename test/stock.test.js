const test = require("node:test");
const assert = require("node:assert/strict");
const { setTimeout: wait } = require("node:timers/promises");
const { createStock } = require("../src/stock");

test("knows how many mugs are left", async () => {
  const stock = createStock();
  stock.refresh();
  await wait(20);
  assert.equal(stock.left("Stoneware mug"), 12);
});
