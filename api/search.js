const DEEZER_API = 'https://api.deezer.com';
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

async function deezerFetch(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT,
          'Accept': 'application/json, text/plain, */*',
          'Accept-Language': 'en-US,en;q=0.9',
          'Referer': 'https://www.deezer.com/',
          'Origin': 'https://www.deezer.com'
        }
      });
      
      if (!response.ok) {
        if (response.status === 429 && i < retries - 1) {
          await new Promise(r => setTimeout(r, 1000 * (i + 1)));
          continue;
        }
        throw new Error(`Deezer API returned ${response.status}`);
      }
      
      return response;
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise(r => setTimeout(r, 500));
    }
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const q = req.query.q;
  
  if (!q) {
    return res.status(400).json({ error: "Missing search query" });
  }

  try {
    const response = await deezerFetch(`${DEEZER_API}/search?q=${encodeURIComponent(q)}`);
    const data = await response.text();
    res.setHeader('Content-Type', 'application/json');
    res.status(200).end(data);
  } catch (error) {
    console.error('[search.js]', error.message);
    res.status(500).json({ error: error.message || "Failed to fetch from Deezer" });
  }
}
