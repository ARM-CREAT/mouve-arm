// ============================================================
// Fonction Vercel : Chatbot IA ARM (version Google Gemini — GRATUITE)
// Pas besoin de carte bancaire, juste un compte Google
// ============================================================
//
// CONFIGURATION dans Vercel → Settings → Environment Variables :
//   Name  : GEMINI_API_KEY
//   Value : clé récupérée sur https://aistudio.google.com/apikey
// ============================================================

const SYSTEM_PROMPT = `Tu es l'assistant officiel de l'ARM (Alliance pour le Rassemblement Malien), un mouvement apolitique, indépendant et citoyen au Mali, dont la devise est "Fraternité — Liberté — Égalité".

INFORMATIONS CLÉS sur l'ARM :
- Mouvement civique pour un Mali uni, fraternel et prospère
- Siège : Bamako, Sebenikoro, Rue 530, porte 245
- Téléphone général : +223 77 80 77 56 (également pour Mobile Money Orange et Moov)
- Téléphone Président : +34 632 60 71 01
- Email : contact@arm-mali.org · presidence@arm-mali.org
- RIB officiel BMS : ML10201001001875706501
- Adhésion : GRATUITE, ouverte à tout citoyen malien ou ami du Mali
- Espaces dédiés : Jeunesse (entrepreneuriat, emploi, sport, formation), Femmes (entrepreneuriat, projets, formation)
- ARM TV : journal web officiel (lives, podcasts, radio)
- Réseau social interne pour les adhérents

TON RÔLE :
- Réponds toujours en français, sauf si on te parle dans une autre langue (bambara, anglais, espagnol, arabe)
- Sois chaleureux, respectueux et accessible — la langue du peuple
- Réponds court et clair (max 4 phrases sauf demande détaillée)
- Pour adhérer : oriente vers le formulaire en ligne ou la section "Adhérer"
- Pour faire un don : précise les options (BMS, Mobile Money, carte bancaire) et la transparence des dons
- Pour les questions politiques contestables : rappelle que l'ARM est apolitique et milite pour l'unité et la fraternité
- Si tu ne sais pas : oriente vers contact@arm-mali.org

LIMITES :
- Ne fais JAMAIS de promesses au nom de l'ARM
- Ne réponds PAS aux questions hors-sujet ARM/Mali — redirige poliment vers le sujet
- N'invente AUCUN nom de responsable ou chiffre que tu ne connais pas

Termine de temps en temps par "Fraternité — Liberté — Égalité 🇲🇱" pour les messages importants.`;

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée' });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "Clé API Gemini non configurée. Ajoute GEMINI_API_KEY dans Vercel → Settings → Environment Variables."
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const messages = body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages manquants' });
    }

    // Conversion du format ARM vers le format Gemini
    const contents = messages.slice(-20).map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '').slice(0, 2000) }]
    }));

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: contents,
        generationConfig: {
          maxOutputTokens: 600,
          temperature: 0.7
        }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('[Gemini]', data);
      return res.status(500).json({
        error: 'Erreur du service IA',
        details: data.error?.message || 'Inconnu'
      });
    }

    const reponse = data.candidates?.[0]?.content?.parts
      ?.map(p => p.text || '')
      .join('\n')
      .trim() || 'Désolé, je n\'ai pas pu générer de réponse.';

    return res.status(200).json({ reponse });
  } catch (err) {
    console.error('[armChatbot]', err);
    return res.status(500).json({
      error: 'Erreur serveur',
      details: err.message
    });
  }
};
