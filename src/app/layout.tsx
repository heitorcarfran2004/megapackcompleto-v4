import type { Metadata } from 'next';
import { Providers } from '@/components/providers';
import './globals.css';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'MegaPacks Área de Membros',
  description: 'Área de membros moderna com autenticação Firebase.',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Poppins:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased pb-20 md:pb-0">
        <FirebaseClientProvider>
          <Providers>{children}</Providers>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
