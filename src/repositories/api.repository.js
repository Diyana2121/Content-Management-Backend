// The only file that calls the real target APIs. If an API changes, edit it here.
import env from '../config/env.js';

// answers are reused for cacheSeconds; the last answer is used if the API is down
const cache = new Map();

async function get(path, query) {
  const url = new URL(path, env.apiBaseUrl);
  Object.entries(query).forEach(([k, v]) => url.searchParams.set(k, v));
  const key = url.toString();

  const hit = cache.get(key);
  if (hit && hit.expires > Date.now()) return hit.answer;

  try {
    const res = await fetch(url, {
      headers: { 'x-api-key': env.apiKey },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const answer = await res.json();
    if (answer.status !== 'SUCCESS') throw new Error(`status ${answer.status}`);
    cache.set(key, { answer, expires: Date.now() + env.cacheSeconds * 1000 });
    return answer;
  } catch (err) {
    if (hit) {
      console.warn(`API ${url.pathname} failed (${err.message}), using the last answer`);
      return hit.answer;
    }
    throw new Error(`API ${url.pathname} failed: ${err.message}`);
  }
}

const two = (n) => String(n).padStart(2, '0');

export default {
  // 501 = retail, 500 = wholesale
  getMainChannelMonthly: ({ channel, year, month }) =>
    get('/api/prod/target/main-channel-monthly-wise', { main_channel: channel, year, month }),

  getTmSite: ({ tmCode, period, year, month }) =>
    get('/api/prod/target/tm-site', { tm_code: tmCode, year, month: two(month), period }),

  // one row per TM (the row code is the TM's EPF)
  getSubChannelTm: ({ subChannel, period, year, month }) =>
    get('/api/prod/target/sub-channel-tm', { sub_channel: subChannel, year, month: two(month), period }),
};