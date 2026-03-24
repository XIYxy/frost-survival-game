const http = require('http');
const fs = require('fs');
const path = require('path');

http.createServer((req, res) => {
    let fp = path.join(__dirname, req.url === '/' ? '/game/index.html' : req.url);
    fs.readFile(fp, (err, data) => {
        if (err) { res.writeHead(404); res.end('404'); return; }
        const ext = path.extname(fp);
        const types = {
            '.html': 'text/html',
            '.js': 'application/javascript',
            '.css': 'text/css',
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.gif': 'image/gif'
        };
        res.writeHead(200, { 'Content-Type': types[ext] || 'text/plain' });
        res.end(data);
    });
}).listen(8081, () => console.log('Server running on http://localhost:8081'));
