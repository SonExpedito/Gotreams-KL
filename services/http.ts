export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api${path}`, { ...init, credentials: 'include', cache: 'no-store', headers: { ...(init.body ? {'Content-Type':'application/json'} : {}), ...init.headers } });
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(`${data?.erro || data?.mensagem || data?.message || 'Não foi possível completar a solicitação'} (HTTP ${res.status})`);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}
