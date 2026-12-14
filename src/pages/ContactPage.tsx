import { useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { ContactSection } from '../components/sections/ContactSection';

export function ContactPage() {
  useEffect(() => {
    document.title = 'Contact — Tabletop Socials';
  }, []);

  return (
    <Layout>
      <main className="flex-1 py-section-sm md:py-section-lg">
        <ContactSection />
      </main>
    </Layout>
  );
}
