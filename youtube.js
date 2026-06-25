/* ===================================================================
   Passerelle ARM TV — lit le flux public de la chaîne YouTube
   et le renvoie en JSON (côté serveur => pas de problème CORS,
   pas de clé API, pas de quota).
   Accessible sur :  https://VOTRE-SITE/api/youtube
   Option :          /api/youtube?channel=UCxxxx (autre chaîne)
=================================================================== */
export default async function handler(req, res) {
  const channel =
    (req.query && req.query.channel) || 'UCos3GblFbh5WAErVXYWe3Jw';
  const feed =
    'https://www.youtube.com/feeds/videos.xml?channel_id=' +
    encodeURIComponent(channel);

  const decode = (s) =>
    (s || '')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"');

  try {
    const r = await fetch(feed, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const xml = await r.text();
    const videos = [];
    const blocks = xml.split('<entry>').slice(1);
    for (const b of blocks) {
      const vid = (b.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1];
      if (!vid) continue;
      const title = decode((b.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
      const published = (b.match(/<published>([^<]+)<\/published>/) || [])[1] || '';
      const thumb =
        (b.match(/<media:thumbnail url="([^"]+)"/) || [])[1] ||
        'https://i.ytimg.com/vi/' + vid + '/hqdefault.jpg';
      const desc = decode((b.match(/<media:description>([\s\S]*?)<\/media:description>/) || [])[1] || '');
      videos.push({ id: vid, title, published, thumb, desc });
    }
    // Cache CDN : 10 min, rafraîchi en arrière-plan
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1800');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({ ok: true, channel, count: videos.length, videos });
  } catch (e) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({ ok: false, error: String(e && e.message || e), videos: [] });
  }
}
