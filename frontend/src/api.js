// Em desenvolvimento e preview, Vite encaminha /api ao Express.
export const API = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');
const names = { idusuario: 'idUsuario', idautor: 'idAutor', ideditora: 'idEditora', idlivro: 'idLivro', idsolicitacao: 'idSolicitacao', idgenero: 'idGenero', idpedido: 'idPedido' };
export function normalizeResponse(value) {
  if (Array.isArray(value)) return value.map(normalizeResponse);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, val]) => [names[key] || key, normalizeResponse(val)]));
  return value;
}
export async function api(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API}${path}`, {
      ...options, credentials: 'include',
      headers: { Accept: 'application/json', ...(options.body && !(options.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}), ...options.headers },
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Não foi possível conectar à API. Verifique se o backend está em execução.');
  }
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; }
  catch { throw new Error(`Resposta não JSON da API (HTTP ${response.status}). Confira o endereço e o proxy do backend.`); }
  if (!response.ok) throw new Error(data?.msg || data?.message || `Erro HTTP ${response.status}`);
  return normalizeResponse(data);
}
