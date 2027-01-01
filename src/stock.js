// How many of each product are left. The warehouse answers when it is ready.
const answer = () => new Promise((done) => setTimeout(() => done({ "Stoneware mug": 12 }), Math.random() * 40));

const createStock = () => {
  let levels = {};
  return {
    refresh: async () => {
      levels = await answer();
    },
    left: (name) => levels[name] ?? 0,
  };
};

module.exports = { createStock };
