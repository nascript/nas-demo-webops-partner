const http = require('http');
const PORT = process.env.PORT || 3000;
const VERSION = require('./package.json').version;
const WELCOME = process.env.WELCOME_TEXT || 'Hello from WebOps';

http
  .createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ status: 'ok', version: VERSION }));
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(
      '<!doctype html><meta charset="utf-8"><title>Nas Demo Partner</title>' +
        '<body style="font-family:system-ui;background:#7c3aed;color:#fff;display:grid;place-items:center;height:100vh;margin:0">' +
        '<main style="text-align:center"><h1>Nas Demo Partner</h1><p>' + WELCOME + '</p>' +
        '<p>Version ' + VERSION + '</p></main></body>'
    );
  })
  .listen(PORT, () => console.log('nas-demo-webops-partner ' + VERSION + ' listening on ' + PORT));
