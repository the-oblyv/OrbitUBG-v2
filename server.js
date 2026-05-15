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
