import { api } from './http';
export type StatusPedido = 'PROCESSANDO'|'COMPRA_REALIZADA'|'COMPRA_RECUSADA';
export interface CompraResponse { status: string; mensagem:string; protocolo:string; }
export interface PedidoStatus { protocolo:string; liveId:string; usuarioId:string; quantidade:number; status:StatusPedido; mensagem:string; dataCriacao?:string; }
export const comprarIngresso = (liveId:string,quantidade:number) => api<CompraResponse>('/vendas/comprar',{method:'POST',body:JSON.stringify({liveId,quantidade})});
export const consultarPedido = (protocolo:string) => api<PedidoStatus>(`/vendas/pedidos/${encodeURIComponent(protocolo)}`);
export const listarPedidos = () => api<PedidoStatus[]>('/vendas/pedidos');
export const reenviarPedido = (protocolo:string) => api<CompraResponse>(`/vendas/pedidos/${encodeURIComponent(protocolo)}/reenviar`,{method:'POST'});
export const rotuloStatus = (s:StatusPedido) => ({PROCESSANDO:'Processando',COMPRA_REALIZADA:'Confirmado',COMPRA_RECUSADA:'Recusado'}[s]);
