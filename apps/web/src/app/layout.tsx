import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pokédex',
  description: 'Liste, busque e veja detalhes de Pokémon',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header>
          <Link href="/">Pokédex</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
