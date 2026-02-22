import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import Providers from './providers';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CityOS Planner — AI-Driven Urban Design',
  description:
    'Procedural terrain generation, infrastructure placement, traffic simulation, and AI-powered aerial visualization.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${spaceGrotesk.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
