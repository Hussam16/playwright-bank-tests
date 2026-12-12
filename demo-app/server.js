// Tiny demo bank app for practising Playwright. No libraries needed.
// Start it with: node demo-app/server.js  → http://localhost:3000
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC = path.join(__dirname, 'public');

http.createServer((req, res) => {
  let file = req.url.split('?')[0];
  if (file === '/') file = '/index.html';
  const full = path.join(PUBLIC, path.normalize(file));
  if (!full.startsWith(PUBLIC) || !fs.existsSync(full)) {
    res.writeHead(404);
    return res.end('Not found');
  }
  const type = full.endsWith('.css') ? 'text/css' : full.endsWith('.js') ? 'text/javascript' : full.endsWith('.csv') ? 'text/csv' : 'text/html';
  res.writeHead(200, { 'Content-Type': type });
  fs.createReadStream(full).pipe(res);
}).listen(PORT, () => console.log(`Demo bank running on http://localhost:${PORT}`));
