module.exports.up = function (state) {
  const next = {
    collections: {
      users: [],
      worlds: [],
      sessions: [],
      inventory: [],
      messages: [],
      analytics: [],
    },
  };
  return { ...state, ...next };
};
