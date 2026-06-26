const { AUTH_LOGIN, USER_INFO, WORLD_INFO, ANALYTICS_EVENT, ANALYTICS_METRICS, resolvePath } = require('@hongmongkhoinguyen/protocol');

let fetchImpl = globalThis.fetch;
if (!fetchImpl) {
  try {
    fetchImpl = require('node-fetch');
  } catch (error) {
    throw new Error('Fetch API is not available. Install node-fetch or use Node 18+.');
  }
}

const fetch = fetchImpl;

const parseJson = async (response) => {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return { error: `Failed to parse JSON response: ${text}` };
  }
};

const ensureOk = async (response, url) => {
  const data = await parseJson(response);
  if (!response.ok) {
    const body = typeof data === 'object' ? JSON.stringify(data) : data;
    throw new Error(`Request to ${url} failed ${response.status}: ${body}`);
  }
  return data;
};

module.exports = {
  login: async (baseUrl, credentials) => {
    const url = `${baseUrl}${AUTH_LOGIN}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return ensureOk(response, url);
  },

  getUser: async (baseUrl, userId) => {
    const url = `${baseUrl}${resolvePath(USER_INFO, { id: userId })}`;
    const response = await fetch(url);
    return ensureOk(response, url);
  },

  getWorld: async (baseUrl) => {
    const url = `${baseUrl}${WORLD_INFO}`;
    const response = await fetch(url);
    return ensureOk(response, url);
  },

  sendAnalyticsEvent: async (baseUrl, event) => {
    const url = `${baseUrl}${ANALYTICS_EVENT}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event })
    });
    return ensureOk(response, url);
  },

  getAnalyticsMetrics: async (baseUrl) => {
    const url = `${baseUrl}${ANALYTICS_METRICS}`;
    const response = await fetch(url);
    return ensureOk(response, url);
  }
};
