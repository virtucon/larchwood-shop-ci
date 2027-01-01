const test = require("node:test");
const assert = require("node:assert/strict");
const { Client } = require("pg");

test("reads the products from the database", async () => {
  const db = new Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  try {
    const { rows } = await db.query("SELECT name, pence FROM products ORDER BY id");
    assert.equal(rows.length, 3);
    assert.equal(rows[0].name, "Oak chopping board");
  } finally {
    await db.end();
  }
});
