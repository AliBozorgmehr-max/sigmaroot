// Zero-dependency static server for SigmaRoot (Node.js 14+)
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = +process.env.PORT || 8080;
const HOST = process.env.HOST || '127.0.0.1'; // use HOST=0.0.0.0 to share on your network
const FILE = path.join(__dirname, 'index.html');
http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/' || url === '/index.html') {
    fs.readFile(FILE, (err, data) => {
      if (err) { res.writeHead(500); return res.end('index.html not found'); }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff' });
      res.end(data);
    });
  } else { res.writeHead(404); res.end('Not found'); }
}).listen(PORT, HOST, () => console.log(`SigmaRoot running at http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}`))
  .on('error', e => { console.error(e.code === 'EADDRINUSE' ? `Port ${PORT} is busy. Try: PORT=9090 node server.js` : e.message); process.exit(1); });
