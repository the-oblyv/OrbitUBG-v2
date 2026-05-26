import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(__dirname));

// Reverse proxy for Fastly content
app.get('/prx*', async (req, res) => {
  const proxyBase = 'https://sj.global.ssl.fastly.net';
  const proxyPath = req.originalUrl.replace(/^\/prx/, '') || '/';
  const targetUrl = new URL(proxyPath, proxyBase);

  try {
    const proxyResponse = await fetch(targetUrl, {
      headers: {
        accept: req.headers.accept || '*/*',
        'user-agent': req.headers['user-agent'] || 'OrbitUBG Proxy',
      },
    });

    const contentType = proxyResponse.headers.get('content-type') || '';

    for (const [name, value] of proxyResponse.headers.entries()) {
      const lowerName = name.toLowerCase();
      if (['content-security-policy', 'content-security-policy-report-only', 'x-frame-options', 'set-cookie', 'set-cookie2', 'content-encoding', 'content-length', 'transfer-encoding', 'connection'].includes(lowerName)) {
        continue;
      }
      if (lowerName === 'location' && value) {
        let locationValue = value;

        if (locationValue.startsWith(proxyBase)) {
          locationValue = locationValue.replace(proxyBase, '/prx');
        } else if (locationValue.startsWith('/')) {
          locationValue = `/prx${locationValue}`;
        }

        res.setHeader('location', locationValue);
        continue;
      }
      res.setHeader(name, value);
    }

    res.status(proxyResponse.status);

    if (contentType.includes('text/html')) {
      let html = await proxyResponse.text();

      const proxyHost = '/prx';
      html = html
        .replaceAll('https://sj.global.ssl.fastly.net/', `${proxyHost}/`)
        .replaceAll('https://sj.global.ssl.fastly.net', proxyHost)
        .replaceAll('//sj.global.ssl.fastly.net/', `${proxyHost}/`)
        .replaceAll('//sj.global.ssl.fastly.net', proxyHost)
        .replace(/(href|src|action|content|data-src|data-href|poster)=(["'])\/(?!prx\/)([^"']*)\2/gi, `$1=$2${proxyHost}/$3$2`)
        .replace(/url\(\s*(["']?)\/(?!prx\/)([^\)"']*)\1\s*\)/gi, `url($1${proxyHost}/$2$1)`);

      if (!/<base\s[^>]*href\s*=/.test(html)) {
        html = html.replace(/<head([^>]*)>/i, `<head$1><base href="${proxyHost}/">`);
      } else {
        html = html.replace(/<base\s+([^>]*href\s*=\s*['"])([^'">]*)(['"][^>]*)>/i, `<base $1${proxyHost}/$3>`);
      }

      return res.send(html);
    }

    const body = await proxyResponse.arrayBuffer();
    return res.send(Buffer.from(body));
  } catch (error) {
    console.error('Proxy error:', error);
    return res.status(502).send('Bad gateway');
  }
});

// API endpoint for AI chat
app.post('/api/ai', async (req, res) => {
  try {
    const API_KEY = process.env.MISTRAL_API_KEY;

    if (!API_KEY) {
      return res.status(500).json({
        reply: "Error: MISTRAL_API_KEY is not set"
      });
    }

    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "mistral-small",
        messages: req.body.messages
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Mistral API error:", errorData);
      return res.status(response.status).json({
        reply: "Error calling AI service"
      });
    }

    const data = await response.json();

    res.status(200).json({
      reply: data.choices?.[0]?.message?.content || "No response"
    });
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({
      reply: "Server error: " + error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
