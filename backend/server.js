require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50kb' }));

// Link safety check via Google Safe Browsing
app.post('/api/check-url', async (req, res) => {
  const { url } = req.body;

  if (typeof url !== 'string' || !/^https?:\/\//i.test(url)) {
    return res.status(400).json({ error: 'Please provide a valid http(s) URL.' });
  }
  if (!process.env.GOOGLE_SAFE_BROWSING_KEY) {
    return res.status(500).json({ error: 'Google API key is missing in backend/.env.' });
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

    if (!response.ok) {
      console.error('Safe Browsing error:', data);
      return res.status(502).json({ error: 'Google check failed. See the backend terminal.' });
    }

    const flagged = Array.isArray(data.matches) && data.matches.length > 0;
    res.json({
      url,
      safe: !flagged,
      threats: flagged ? data.matches.map(m => m.threatType) : [],
    });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: 'Link check service is unavailable.' });
  }
});

// AI security assistant via Groq (with conversation context and cut-off detection)
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;

  if (typeof message !== 'string' || message.length === 0 || message.length > 1000) {
    return res.status(400).json({ error: 'Message must be 1 to 1000 characters.' });
  }
  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'Groq API key is missing in backend/.env.' });
  }

  // Keep the last 6 earlier messages so follow-up questions make sense
  const past = Array.isArray(history)
    ? history
        .slice(-6)
        .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
        .map(m => ({ role: m.role, content: m.content.slice(0, 1500) }))
    : [];

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        messages: [
          {
            role: 'system',
            content:
              'You are a cybersecurity assistant. Answer only security-related questions in clear English. ' +
              'Refuse requests to create malware, exploit systems, or attack others. ' +
              'You may use **bold**, ## headings, and numbered or bullet lists. ' +
              'Do not use Markdown tables. Use bullet points or numbered lists instead. ' +
              'If the user refers to a point number from your earlier answer, look at the earlier messages and explain that point.',
          },
          ...past,
          { role: 'user', content: message },
        ],
        max_tokens: 2000,
      }),
    });
    const data = await response.json();

    if (!response.ok) {
      console.error('Groq error:', data);
      return res.status(502).json({ error: 'AI check failed. See the backend terminal.' });
    }

    const choice = data.choices?.[0];
    res.json({
      reply: choice?.message?.content ?? 'No response.',
      truncated: choice?.finish_reason === 'length', // true means the answer was cut off
    });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: 'AI service is unavailable.' });
  }
});

// Scam message analyzer via Groq
app.post('/api/analyze-message', async (req, res) => {
  const { message } = req.body;

  if (typeof message !== 'string' || message.trim().length < 5 || message.length > 2000) {
    return res.status(400).json({ error: 'Message must be 5 to 2000 characters.' });
  }
  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'Groq API key is missing in backend/.env.' });
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        messages: [
          {
            role: 'system',
            content:
              'You are a cybersecurity expert who checks messages for scams and phishing. ' +
              'Reply in clear English using this format:\n' +
              'Verdict: Likely scam / Suspicious / Looks safe\n' +
              'Red flags: a short list of warning signs (or "None found")\n' +
              'What to do: 2 to 3 short steps.\n' +
              'Never help write scam or phishing messages.',
          },
          { role: 'user', content: `Check this message:\n\n${message}` },
        ],
        max_tokens: 800,
      }),
    });
    const data = await response.json();

    if (!response.ok) {
      console.error('Groq error:', data);
      return res.status(502).json({ error: 'AI check failed. See the backend terminal.' });
    }

    res.json({ reply: data.choices?.[0]?.message?.content ?? 'No response.' });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: 'AI service is unavailable.' });
  }
});

// CVE lookup via NIST NVD (free, no key needed for light use)
app.post('/api/cve', async (req, res) => {
  const { cveId } = req.body;

  if (typeof cveId !== 'string' || !/^CVE-\d{4}-\d{4,}$/i.test(cveId.trim())) {
    return res.status(400).json({ error: 'Enter a valid CVE ID, like CVE-2021-44228.' });
  }

  try {
    const id = cveId.trim().toUpperCase();
    const response = await fetch(
      `https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=${encodeURIComponent(id)}`
    );

    if (!response.ok) {
      console.error('NVD error:', response.status);
      return res.status(502).json({ error: 'NIST NVD check failed. See the backend terminal.' });
    }

    const data = await response.json();
    const item = data.vulnerabilities?.[0]?.cve;
    if (!item) {
      return res.status(404).json({ error: 'No CVE found with this ID.' });
    }

    const description = item.descriptions?.find(d => d.lang === 'en')?.value ?? 'No description.';
    const metrics = item.metrics?.cvssMetricV31?.[0] ?? item.metrics?.cvssMetricV2?.[0];
    const score = metrics?.cvssData?.baseScore ?? null;
    const severity = metrics?.cvssData?.baseSeverity ?? metrics?.baseSeverity ?? 'Unknown';

    res.json({ id, description, score, severity, published: item.published });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: 'CVE service is unavailable.' });
  }
});

app.listen(process.env.PORT || 3000, () => console.log('Backend running on port', process.env.PORT || 3000));