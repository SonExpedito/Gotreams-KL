import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { AuthProvider } from './Authcontext';
import Shell from './components/Shell';
export const metadata: Metadata = {title:'Gotreams | Sua próxima live',description:'Descubra lives, crie eventos e reserve seus ingressos.'};
export default function RootLayout({children}:{children:ReactNode}) {return <html lang="pt-BR"><body><AuthProvider><Shell>{children}</Shell></AuthProvider></body></html>}
