module.exports = function handler(req, res) {
  try {
    const zlib = require('zlib');
    const parts = [];
    for (let i = 0; i <= 6; i++) {
      parts.push(require('./_data' + i));
    }
    const DATA = parts.join('');
    const html = zlib.gunzipSync(Buffer.from(DATA, 'base64'));
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).send(html);
  } catch (err) {
    res.status(500).send('assembler error: ' + ((err && err.stack) || (err && err.message) || String(err)));
  }
};
