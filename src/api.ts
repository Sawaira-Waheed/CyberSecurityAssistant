import { BACKEND_URL } from './config';

// js-sha1 ko CommonJS tarike se load kar rahe hain taake TypeScript error na de
const sha1: (message: string) => string = require('js-sha1');

export async function checkUrl(url: string) {
  const res = await fetch(`${BACKEND_URL}/api/check-url`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });
  return res.json();
}

export async function askAssistant(
  message: string,
  history: { role: string; content: string }[] = []
) {
  const res = await fetch(`${BACKEND_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
  });
  return res.json();
}

// Returns how many times the password appeared in known breaches (0 = not found).
// Only the first 5 characters of the SHA-1 hash leave the phone.
export async function checkPassword(password: string): Promise<number> {
  const hash = sha1(password).toUpperCase();
  const prefix = hash.slice(0, 5);
  const suffix = hash.slice(5);

  const res = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
  const text = await res.text();
  const match = text.split('\n').find(line => line.startsWith(suffix));
  return match ? parseInt(match.split(':')[1], 10) : 0;
}

export async function analyzeMessage(message: string) {
  const res = await fetch(`${BACKEND_URL}/api/analyze-message`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });
  return res.json();
}

export async function lookupCve(cveId: string) {
  const res = await fetch(`${BACKEND_URL}/api/cve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cveId }),
  });
  return res.json();
}