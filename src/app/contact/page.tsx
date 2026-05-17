import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Dr. Alex Carter',
  description: 'Book an appointment with Dr. Alex Carter. Contact us for consultation, location, working hours, and appointment booking.',
};

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main>
        <Contact />
      </main>
      <Footer />
    </>
  );
}