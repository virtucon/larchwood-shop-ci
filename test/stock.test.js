const test = require("node:test");
const assert = require("node:assert/strict");
const { createStock } = require("../src/stock");

test("knows how many mugs are left", async () => {
  const stock = createStock();
  await stock.refresh();
  assert.equal(stock.left("Stoneware mug"), 12);
});
