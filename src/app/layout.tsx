import type { Metadata } from 'next';
import './globals.css';
import { StudioProvider } from '@/context/StudioContext';

export const metadata: Metadata = {
  title: 'AIHer Studio | Women Entrepreneurs Business Co-Pilot',
  description:
    'Complete multilingual digital business studio for women entrepreneurs — Sell, Buy, Advertise, Create Content, WhatsApp Studio, Excel & Tally, AI Tools, and Government Schemes.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mr" className="h-full antialiased">
      <body className="min-h-full bg-[#FAF7F2] text-[#2A1A24] font-sans">
        <StudioProvider>{children}</StudioProvider>
      </body>
    </html>
  );
}
