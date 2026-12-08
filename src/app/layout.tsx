import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { MotionProvider } from '@/context/MotionContext';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'AetherEstate 3D | Spatial Real Estate & Investor Showcase',
  description:
    'Interactive 3D architectural real estate platform with volumetric CAD inspection, ROI underwriting, and integrated client CRM pipeline.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="min-h-screen bg-[#060913] font-sans text-slate-100 antialiased selection:bg-amber-400 selection:text-slate-950">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
