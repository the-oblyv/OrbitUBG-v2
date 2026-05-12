const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.static("public"));
app.get("/api/search", async (req, res) => {
    const q = req.query.q;
    try {
        const response = await fetch(`https://api.deezer.com/search?q=${encodeURIComponent(q)}`);
        const data = await response.text();
        res.type("application/json").send(data);
    } catch {
        res.status(500).json({ error: "Failed to fetch Deezer" });
    }
});
app.get("/api/artist/:id", async (req, res) => {
    try {
        const response = await fetch(`https://api.deezer.com/artist/${req.params.id}`);
        const data = await response.text();
        res.type("application/json").send(data);
    } catch {
        res.status(500).json({ error: "Failed to fetch artist" });
    }
});
app.get("/api/artist/:id/albums", async (req, res) => {
    try {
        const response = await fetch(`https://api.deezer.com/artist/${req.params.id}/albums`);
        const data = await response.text();
        res.type("application/json").send(data);
    } catch {
        res.status(500).json({ error: "Failed to fetch albums" });
    }
});
app.get("/api/artist/:id/top", async (req, res) => {
    try {
        const response = await fetch(`https://api.deezer.com/artist/${req.params.id}/top?limit=20`);
        const data = await response.text();
        res.type("application/json").send(data);
    } catch {
        res.status(500).json({ error: "Failed to fetch top tracks" });
    }
});
app.get("/api/album/:id", async (req, res) => {
    try {
        const response = await fetch(`https://api.deezer.com/album/${req.params.id}`);
        const data = await response.text();
        res.type("application/json").send(data);
    } catch {
        res.status(500).json({ error: "Failed to fetch album" });
    }
});
app.get("/api/track/:id", async (req, res) => {
    try {
        const response = await fetch(`https://api.deezer.com/track/${req.params.id}`);
        const data = await response.text();
        res.type("application/json").send(data);
    } catch {
        res.status(500).json({ error: "Failed to fetch track" });
    }
});
const SC_SEARCH_BASE = "https://sc1.maid.zone/_/api/v2/search/tracks?q=";
const SC_PLAY_URL    = (u, t) => `https://sc1.maid.zone/_/api/progressive/${u}/${t}`;
const SC_DL_URL      = (u, t) => `https://sc1.maid.zone/_/api/progressive/${u}/${t}?redirect=true`;
app.get("/api/resolve", async (req, res) => {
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
        res.json({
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
});
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});