import { api } from './http';
export interface Live { id:string; titulo:string; descricao:string; precoIngresso:number; capacidadeMaxima:number; vagasOcupadas:number; categoria:string|null; capaUrl:string|null; criadorId:string|null; criadorNome:string|null; }
export interface NovaLive { titulo:string; descricao:string; precoIngresso:number; capacidadeMaxima:number; categoria:string; capaUrl:string; }
export const listarLives = () => api<Live[]>('/lives');
export const obterLive = (id:string) => api<Live>(`/lives/${encodeURIComponent(id)}`);
export const criarLive = (dados:NovaLive) => api<Live>('/lives',{method:'POST',body:JSON.stringify(dados)});
export const vagasRestantes = (live:Live) => Math.max(0,live.capacidadeMaxima-(live.vagasOcupadas??0));
export const moeda = (v:number) => new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(Number(v));
export const categorias = ['Games','Just Chatting','Música','Esportes','Tecnologia','Arte','Outros'];
