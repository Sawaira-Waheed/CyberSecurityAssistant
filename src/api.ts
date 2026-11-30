import { BACKEND_URL } from './config';

export async function checkUrl(url: string) {
  const res = await fetch(`${BACKEND_URL}/api/check-url`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });
  return res.json();
}