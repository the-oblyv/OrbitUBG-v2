import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import { createProxyMiddleware } from 'http-proxy-middleware';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Fastly Proxy Middleware Config
const fastlyProxy = createProxyMiddleware({
  target: 'https://bloxcraft.win',
  changeOrigin: true,
  pathRewrite: {
    '^/proxy': '', // Removes /proxy from the URL before sending to Fastly
  },
  on: {
    proxyReq: (proxyReq) => {
      proxyReq.setHeader('Host', 'bloxcraft.win/apps/dominum-browser/index.html');
    }
  }
});

// 2. Proxy routing (Must sit BEFORE express.json())
app.use('/proxy', fastlyProxy);

// Middleware
app.use(cors());
app.use(express.json());

// Serve static assets (This automatically serves prx.html when you visit /prx.html)
app.use(express.static(__dirname));

// API endpoint for AI chat
app.post('/api/ai', async (req, res) => {
  try {
    const API_KEY = process.env.MISTRAL_API_KEY;

    if (!API_KEY) {
      return res.status(500).json({
        reply: "Error: MISTRAL_API_KEY is not set"
      });
    }

    const response = await fetch("https://mistral.ai", {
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
