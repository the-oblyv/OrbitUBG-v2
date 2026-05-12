const SC_SEARCH_BASE = "https://sc1.maid.zone/_/api/v2/search/tracks?q=";
const SC_PLAY_URL    = (u, t) => `https://sc1.maid.zone/_/api/progressive/${u}/${t}`;
const SC_DL_URL      = (u, t) => `https://sc1.maid.zone/_/api/progressive/${u}/${t}?redirect=true`;

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { artist, title } = req.query;
  
  if (!artist || !title) {
    return res.status(400).json({ error: "Missing artist or title" });
  }

  try {
    const q = encodeURIComponent(`${artist} ${title}`);
    const response = await fetch(`${SC_SEARCH_BASE}${q}&limit=5`);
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
    res.status(500).json({ error: "Failed to resolve track" });
  }
}
