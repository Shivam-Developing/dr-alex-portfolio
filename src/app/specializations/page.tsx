import Specializations from '@/components/Specializations';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cancer Specializations | Dr. Alex Carter',
  description: 'Comprehensive cancer treatment for Brain Tumor, Head & Neck, Breast, Prostate, Lung, Cervical cancers and more with advanced radiation therapy.',
};

export default function SpecializationsPage() {
  return (
    <>
      <Navigation />
      <main>
        <Specializations />
        <Contact />
      </main>
      <Footer />
    </>
  );
}