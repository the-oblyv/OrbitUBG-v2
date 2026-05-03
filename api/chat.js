export default async function handler(req, res) {
  const API_KEY = process.env.MISTRAL_API_KEY;

  try {
    const incoming = req.body.messages || [];

    const messages = incoming.map(m => {
      if (m.image) {
        return {
          role: m.role,
          content: [
            { type: "text", text: m.content || "" },
            {
              type: "image_url",
              image_url: m.image
            }
          ]
        };
      }

      return {
        role: m.role,
        content: m.content || ""
      };
    });

    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "pixtral-12b-2409",
        messages
      })
    });

    const data = await response.json();

    res.status(200).json({
      reply: data.choices?.[0]?.message?.content || "No response"
    });

  } catch (err) {
    res.status(500).json({ reply: "Server error" });
  }
}
