/* ===================================================================
   Passerelle ARM TV — lit le flux public de la chaine YouTube
   et le renvoie en JSON (cote serveur => pas de probleme CORS,
   pas de cle API, pas de quota).
   Format CommonJS = compatible avec Vercel meme sans package.json.
   Accessible sur :  https://VOTRE-SITE/api/youtube
   Option :          /api/youtube?channel=UCxxxx (autre chaine)
=================================================================== */
module.exports = async function handler(req, res) {
  var channel =
    (req.query && req.query.channel) || 'UCos3GblFbh5WAErVXYWe3Jw';
  var feed =
    'https://www.youtube.com/feeds/videos.xml?channel_id=' +
    encodeURIComponent(channel);

  function decode(s) {
    return (s || '')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"');
  }
  function pick(block, re) {
    var m = block.match(re);
    return m ? m[1] : '';
  }

  try {
    var r = await fetch(feed, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; ARM-TV/1.0; +https://mouve-arm.vercel.app)'
      }
    });
    if (!r.ok) {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.status(200).json({ ok: false, error: 'feed status ' + r.status, videos: [] });
      return;
    }
    var xml = await r.text();
    var videos = [];
    var blocks = xml.split('<entry>').slice(1);
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      var vid = pick(b, /<yt:videoId>([^<]+)<\/yt:videoId>/);
      if (!vid) continue;
      var title = decode(pick(b, /<title>([\s\S]*?)<\/title>/));
      var published = pick(b, /<published>([^<]+)<\/published>/);
      var thumb =
        pick(b, /<media:thumbnail url="([^"]+)"/) ||
        'https://i.ytimg.com/vi/' + vid + '/hqdefault.jpg';
      var desc = decode(pick(b, /<media:description>([\s\S]*?)<\/media:description>/));
      videos.push({ id: vid, title: title, published: published, thumb: thumb, desc: desc });
    }
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1800');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({ ok: true, channel: channel, count: videos.length, videos: videos });
  } catch (e) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({ ok: false, error: String((e && e.message) || e), videos: [] });
  }
};
