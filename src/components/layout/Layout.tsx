import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PageTransition } from './PageTransition';

interface LayoutProps {
  children: ReactNode;
  hideTopNavbar?: boolean;
}

export function Layout({ children, hideTopNavbar = false }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {!hideTopNavbar && <Navbar />}
      <PageTransition>{children}</PageTransition>
      <Footer />
    </div>
  );
}
