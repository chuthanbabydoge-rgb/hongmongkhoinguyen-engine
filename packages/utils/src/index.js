const buildMetrics = () => {
  const state = {
    requests: 0,
    success: 0,
    failures: 0,
    averageRequestTime: 0,
    totalRequestTime: 0,
    custom: {}
  };

  return {
    state,
    recordRequest: ({ success = true, duration = 0, custom = {} } = {}) => {
      state.requests += 1;
      if (success) state.success += 1;
      else state.failures += 1;
      state.totalRequestTime += duration;
      state.averageRequestTime = Math.round(state.totalRequestTime / state.requests);
      Object.entries(custom).forEach(([key, value]) => {
        if (typeof value === 'number') {
          state.custom[key] = (state.custom[key] || 0) + value;
        } else {
          state.custom[key] = value;
        }
      });
    },
    increment: (name, value = 1) => {
      state[name] = (state[name] || 0) + value;
      return state[name];
    },
    set: (name, value) => {
      state[name] = value;
      return value;
    },
    getMetrics: () => state
  };
};

module.exports = { buildMetrics };
