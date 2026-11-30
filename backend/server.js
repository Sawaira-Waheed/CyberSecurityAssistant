require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10kb' }));

// Link safety check via Google Safe Browsing
app.post('/api/check-url', async (req, res) => {
  const { url } = req.body;
  if (typeof url !== 'string' || !/^https?:\/\//i.test(url)) {
    return res.status(400).json({ error: 'Provide a valid http(s) URL.' });
  }

  try {
    const response = await fetch(
      `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${process.env.GOOGLE_SAFE_BROWSING_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client: { clientId: 'cyber-assistant', clientVersion: '1.0.0' },
          threatInfo: {
            threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE', 'POTENTIALLY_HARMFUL_APPLICATION'],
            platformTypes: ['ANY_PLATFORM'],
            threatEntryTypes: ['URL'],
            threatEntries: [{ url }],
          },
        }),
      }
    );
    const data = await response.json();
    const flagged = Array.isArray(data.matches) && data.matches.length > 0;
    res.json({
      url,
      safe: !flagged,
      threats: flagged ? data.matches.map(m => m.threatType) : [],
    });
  } catch (err) {
    res.status(502).json({ error: 'Link check service unavailable.' });
  }
});

// AI security assistant via Groq (OpenAI-compatible API)
app.post('/api/chat', async (req, res) => {
  const { message } = req.body;
  if (typeof message !== 'string' || message.length === 0 || message.length > 1000) {
    return res.status(400).json({ error: 'Message must be 1 to 1000 characters.' });
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant', // check Groq's docs for current free models
        messages: [
          {
            role: 'system',
            content:
              'You are a cybersecurity assistant. Answer only security-related questions. ' +
              'Refuse requests to create malware, exploit systems, or attack others. Be clear and concise.',
          },
          { role: 'user', content: message },
        ],
        max_tokens: 500,
      }),
    });
    const data = await response.json();
    res.json({ reply: data.choices?.[0]?.message?.content ?? 'No response.' });
  } catch (err) {
    res.status(502).json({ error: 'AI service unavailable.' });
  }
});

app.listen(process.env.PORT || 3000, () => console.log('Backend running'));