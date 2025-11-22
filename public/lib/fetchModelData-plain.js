// Plain fetchModel exposed as window.fetchModel for non-module frontend
window.fetchModel = async function (endpoint) {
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
};
