// Use your HTTPS backend URL (see Step 5 for how to get one)
export const BACKEND_URL = 'https://your-backend-url.example.com';

export async function checkUrl(url: string) {
  const res = await fetch(`${BACKEND_URL}/api/check-url`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });
  return res.json();
}

export async function askAssistant(message: string) {
  const res = await fetch(`${BACKEND_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });
  return res.json();
}

// Password check: k-anonymity, so only a 5-character hash prefix leaves the device.
// No API key needed.
export async function isPasswordBreached(password: string): Promise<number> {
  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-1', data); // not available in all RN runtimes
  const hash = Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  const prefix = hash.slice(0, 5);
  const suffix = hash.slice(5);

  const res = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
  const text = await res.text();
  const match = text.split('\n').find(line => line.startsWith(suffix));
  return match ? parseInt(match.split(':')[1], 10) : 0;
}