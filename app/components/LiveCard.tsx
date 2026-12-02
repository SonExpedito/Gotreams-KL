import Link from 'next/link';
import { type Live, moeda, vagasRestantes } from '@/services/lives';
export function Cover({live}:{live:Live}) {
  const n=Array.from(live.id||live.titulo).reduce((a,c)=>a+c.charCodeAt(0),0)%4;
  return <div className={`cover cover-${n}`}>{live.capaUrl&&live.capaUrl.startsWith('https://')?<img src={live.capaUrl} alt="" loading="lazy" referrerPolicy="no-referrer"/>:<><div className="cover-orb"/><span className="cover-play">▶</span><span className="cover-type">{live.categoria||'GOTREAMS'}</span></>}<span className="cover-badge">{vagasRestantes(live)>0?'INGRESSOS':'ESGOTADO'}</span></div>;
}
export default function LiveCard({live}:{live:Live}) {return <Link className="live-card" href={`/live/${encodeURIComponent(live.id)}`}><Cover live={live}/><div className="live-info"><span className="avatar small">{(live.criadorNome||live.titulo)[0]?.toUpperCase()}</span><div className="live-text"><h3>{live.titulo}</h3><p>{live.criadorNome||'Comunidade Gotreams'}</p><span className="tag">{live.categoria||'Outros'}</span></div></div><div className="card-footer"><strong>{Number(live.precoIngresso)===0?'Grátis':moeda(live.precoIngresso)}</strong><span>{vagasRestantes(live)} vagas</span></div></Link>}
