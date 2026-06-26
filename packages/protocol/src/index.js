const AUTH_LOGIN = '/login';
const USER_INFO = '/users/:id';
const WORLD_INFO = '/world';
const ANALYTICS_EVENT = '/analytics/event';
const ANALYTICS_METRICS = '/analytics/metrics';

function resolvePath(template, params) {
  if (!params) return template;
  return template.replace(/:([a-zA-Z0-9_]+)/g, (_, key) => {
    return encodeURIComponent(params[key] ?? `:${key}`);
  });
}

module.exports = {
  AUTH_LOGIN,
  USER_INFO,
  WORLD_INFO,
  ANALYTICS_EVENT,
  ANALYTICS_METRICS,
  resolvePath
};
