// Prices are whole pence everywhere; only the page shows pounds.
const price = (pence) => `£${pence / 100}`;

module.exports = { price };
