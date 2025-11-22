export async function fetchModel(endpoint) {
  // endpoint: one of 'user/list', 'user/<id>', 'photo/photosOfUser/<id>'
  const base = "/api/";
  const url = base + endpoint;
  try {
    const res = await fetch(url);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`HTTP ${res.status}: ${text}`);
    }
    return await res.json();
  } catch (err) {
    console.error("fetchModel error", err);
    throw err;
  }
}
