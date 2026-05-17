import Technologies from '@/components/Technologies';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Advanced Technologies | Dr. Alex Carter',
  description: 'State-of-the-art radiation therapy technologies including IMRT, IGRT, SBRT, Immunotherapy Integration, and Precision Medicine.',
};

export default function TechnologiesPage() {
  return (
    <>
      <Navigation />
      <main>
        <Technologies />
        <Contact />
      </main>
      <Footer />
    </>
  );
}