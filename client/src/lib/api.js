export async function fetchModel(endpoint) {
  const res = await fetch("/api/" + endpoint);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  return res.json();
}
