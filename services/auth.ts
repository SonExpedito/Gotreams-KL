import { api } from './http';
export interface Usuario { usuarioId: string; nome: string; email: string; }
export type LoginResponse = Usuario;
export const realizarLogin = (email: string, senha: string) => api<LoginResponse>('/auth/login', {method:'POST',body:JSON.stringify({email,senha})});
export const registrarUsuario = (nome: string,email: string,senha: string) => api<LoginResponse>('/auth/registro',{method:'POST',body:JSON.stringify({nome,email,senha})});
export async function obterUsuarioAtual(): Promise<Usuario|null> {
  const res = await fetch('/api/auth/me',{credentials:'include',cache:'no-store'});
  if (res.status === 401 || res.status === 403) return null;
  if (!res.ok) throw new Error(`Não foi possível verificar a sessão (HTTP ${res.status}).`);
  return res.json();
}
export const encerrarSessao = () => api<void>('/auth/logout',{method:'POST'});
