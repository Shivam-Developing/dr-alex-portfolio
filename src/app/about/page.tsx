import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Dr. Alex Carter | Senior Radiation Oncologist',
  description: 'Learn about Dr. Alex Carter - Senior Radiation Oncologist with 18+ years of experience, international training from top institutions.',
};

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}