export const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';
export async function api(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    credentials: 'include',
    ...options,
    headers: { ...(options.body && !(options.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}), ...(options.headers || {}) },
  });
  const text = await response.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch { data = { msg: text || 'Resposta inválida do servidor.' }; }
  if (!response.ok) throw new Error(data.msg || data.message || `Erro HTTP ${response.status}`);
  return data;
}
