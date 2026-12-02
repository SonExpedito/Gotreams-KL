"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { useAuth } from '../Authcontext';

const nav = [{url:'/',label:'Descobrir',icon:'⌂'},{url:'/ingressos',label:'Meus ingressos',icon:'▤'},{url:'/studio',label:'Estúdio',icon:'◈'}];
export default function Shell({children}:{children:ReactNode}) {
  const path=usePathname(); const {usuario,carregando,sair}=useAuth(); const [erro,setErro]=useState('');
  return <><header className="topbar"><Link className="brand" href="/" aria-label="Gotreams início"><span className="brand-mark">▶</span><span>go<span>treams</span><b>.</b></span></Link><nav className="top-nav" aria-label="Principal"><Link href="/">Explorar</Link><Link href="/ingressos">Ingressos</Link></nav><div className="top-actions">{usuario?<><Link className="button secondary hide-small" href="/studio">＋ Criar live</Link><span className="avatar" title={usuario.nome}>{usuario.nome?.[0]?.toUpperCase()||'U'}</span><button className="text-button" onClick={()=>{setErro('');sair().catch(e=>setErro(e.message));}}>Sair</button></>:<Link className="button primary" href="/login">{carregando?'Entrar':'Entrar / Criar conta'}</Link>}</div></header>
  <div className="shell"><aside className="sidebar"><p className="eyebrow">Navegação</p>{nav.map(n=><Link key={n.url} href={n.url} className={`nav-link ${path===n.url?'active':''}`} aria-current={path===n.url?'page':undefined}><span aria-hidden>{n.icon}</span>{n.label}</Link>)}<div className="side-bottom"><div className="side-dot"/> <div><strong>Comunidade Gotreams</strong><p>Descubra. Crie. Participe.</p></div></div></aside><main className="workspace">{erro&&<p className="alert" role="alert">{erro}</p>}{children}</main></div></>;
}
