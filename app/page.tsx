"use client";
import {useCallback,useEffect,useState} from 'react';
import Link from 'next/link';
import {categorias,listarLives,type Live} from '@/services/lives';
import LiveCard from './components/LiveCard';
export default function Home(){
 const [lives,setLives]=useState<Live[]>([]),[busca,setBusca]=useState(''),[categoria,setCategoria]=useState('Tudo'),[loading,setLoading]=useState(true),[erro,setErro]=useState('');
 const carregar=useCallback(async()=>{setLoading(true);setErro('');try{setLives(await listarLives());}catch(e){setErro(e instanceof Error?e.message:'Erro ao carregar catálogo');}finally{setLoading(false);}},[]);
 useEffect(()=>{void carregar()},[carregar]);
 const filtradas=lives.filter(l=>(categoria==='Tudo'||(l.categoria||'Outros')===categoria)&&`${l.titulo} ${l.descricao} ${l.criadorNome||''}`.toLowerCase().includes(busca.toLowerCase()));
 return <div className="page"><section className="hero"><div className="hero-content"><div className="eyebrow lime">◉ &nbsp; O palco é seu</div><h1>Seu próximo<br/> <em>grande momento.</em></h1><p>Encontre criadores, descubra novas comunidades e garanta seu lugar na próxima transmissão.</p><div className="actions"><a href="#catalogo" className="button primary">Explorar lives <span>↗</span></a><Link href="/studio" className="button secondary">Criar minha live</Link></div></div><div className="hero-art" aria-hidden="true"><span className="orbit o1"/><span className="orbit o2"/><span className="orbit o3"/><div className="hero-play">▶</div><span className="hero-art-label">GO / LIVE</span></div></section>
 <section id="catalogo" className="section"><div className="section-head"><div><p className="eyebrow">Explore o catálogo</p><h2>Lives para você</h2></div><input className="search" aria-label="Buscar lives" placeholder="⌕  Buscar lives ou criadores" value={busca} onChange={e=>setBusca(e.target.value)}/></div><div className="chips" aria-label="Categorias">{['Tudo',...categorias].map(c=><button key={c} className={`chip ${categoria===c?'selected':''}`} onClick={()=>setCategoria(c)} aria-pressed={categoria===c}>{c}</button>)}</div>
 {loading?<p className="empty">Carregando transmissões...</p>:erro?<div className="empty"><p role="alert">{erro}</p><button className="button secondary" onClick={carregar}>Tentar novamente</button></div>:filtradas.length?<div className="live-grid">{filtradas.map(l=><LiveCard key={l.id} live={l}/>)}</div>:<div className="empty"><span className="empty-icon">▷</span><h3>{lives.length?'Nenhuma live encontrada':'O palco está esperando por você'}</h3><p>{lives.length?'Experimente outra categoria ou busca.':'Seja o primeiro a publicar uma transmissão.'}</p><Link className="button primary" href="/studio">Criar live</Link></div>}</section></div>
}
