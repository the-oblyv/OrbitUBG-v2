const http = require('http');
const https = require('https');

const TARGET_HOST = 'sj.global.ssl.fastly.net';

const server = http.createServer((req, res) => {
    if (req.url.startsWith('/api/prx.js')) {
        req.url = req.url.replace('/api/prx.js', '/'); 
    }

    const options = {
        hostname: TARGET_HOST,
        port: 443,
        path: req.url,
        method: req.method,
        headers: {
            ...req.headers,
            host: TARGET_HOST 
        }
    };

    const proxyReq = https.request(options, (proxyRes) => {
        const headers = { ...proxyRes.headers };

        delete headers['content-security-policy'];
        delete headers['x-frame-options'];
        
        delete headers['content-length']; 

        res.writeHead(proxyRes.statusCode, headers);
        proxyRes.pipe(res, { end: true });
    });

    proxyReq.on('error', (err) => {
        console.error('Request Error:', err);
        res.writeHead(502);
        res.end('Bad Gateway');
    });

    req.pipe(proxyReq, { end: true });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`I work :D`);
});
