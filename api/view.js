// Считает заход на страницу. index.html шлёт POST /api/view при каждом открытии.

const { track, sendJson } = require('./_lib');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'POST only' });
  await track(req, null);
  sendJson(res, 200, { ok: true });
};
