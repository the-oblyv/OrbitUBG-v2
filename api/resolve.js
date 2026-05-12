const SC_SEARCH_BASE = "https://sc1.maid.zone/_/api/v2/search/tracks?q=";
const SC_PLAY_URL    = (u, t) => `https://sc1.maid.zone/_/api/progressive/${u}/${t}`;
const SC_DL_URL      = (u, t) => `https://sc1.maid.zone/_/api/progressive/${u}/${t}?redirect=true`;
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

async function scFetch(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT,
          'Accept': 'application/json'
        }
      });
      
      if (!response.ok) {
        if (response.status === 429 && i < retries - 1) {
          await new Promise(r => setTimeout(r, 1000 * (i + 1)));
          continue;
        }
        throw new Error(`SoundCloud API returned ${response.status}`);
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

  const { artist, title } = req.query;
  
  if (!artist || !title) {
    return res.status(400).json({ error: "Missing artist or title" });
  }

  try {
    const q = encodeURIComponent(`${artist} ${title}`);
    const response = await scFetch(`${SC_SEARCH_BASE}${q}&limit=5`);
    const data = await response.json();
    const hit = (data.collection || [])[0];
    
    if (!hit) {
      return res.status(404).json({ error: "Track not found on SoundCloud" });
    }
    
    const userPermalink  = hit.user.permalink;
    const trackPermalink = hit.permalink;
    
    res.status(200).json({
      userPermalink,
      trackPermalink,
      streamUrl:   SC_PLAY_URL(userPermalink, trackPermalink),
      downloadUrl: SC_DL_URL(userPermalink, trackPermalink),
      artUrl: hit.artwork_url
        ? hit.artwork_url.replace("-large", "-t500x500")
        : (hit.user?.avatar_url || null)
    });
  } catch (err) {
    console.error('[resolve.js]', err.message);
    res.status(500).json({ error: err.message || "Failed to resolve track" });
  }
}
