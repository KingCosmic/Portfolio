import type { Metadata } from 'next';
import './globals.css';
import './switch.css';
import './responsive.css';
import ConsoleShell from './ConsoleShell';

export const metadata: Metadata = {
  title: 'Austyn Studdard | Software Developer',
  description: 'Explore the projects, technical skills and professional experience of Austyn Studdard.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased"><ConsoleShell>{children}</ConsoleShell></body></html>;
}
