import Link from 'next/link';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { Calendar, Users, Microscope, Heart, ArrowRight } from 'lucide-react';

const highlights = [
  {
    icon: Users,
    title: '18+ Years Experience',
    description: 'Expert radiation oncology care backed by decades of clinical practice',
    link: '/about',
    linkText: 'Learn More',
  },
  {
    icon: Microscope,
    title: 'Advanced Technologies',
    description: 'IMRT, IGRT, SBRT and precision medicine for optimal treatment outcomes',
    link: '/technologies',
    linkText: 'Explore Technologies',
  },
  {
    icon: Heart,
    title: 'Comprehensive Care',
    description: 'Treatment for all major cancer types including brain, breast, prostate, and more',
    link: '/specializations',
    linkText: 'View Specializations',
  },
];

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        {/* Highlights Section */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
                Why Choose Dr. Alex Carter
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
                Experience world-class cancer treatment with personalized care and cutting-edge technology right here in San Francisco.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-8 shadow-lg shadow-[#1E3A5F]/5 border border-slate-100 card-hover"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#C9A227]/10 flex items-center justify-center mb-6">
                    <item.icon className="w-7 h-7 text-[#C9A227]" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
                  <p className="text-slate-600 mb-6">{item.description}</p>
                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-2 text-primary-dark font-semibold hover:text-[#C9A227] transition-colors"
                  >
                    {item.linkText}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-[#152A45] via-[#1E3A5F] to-[#2B7A78]">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Start Your Treatment Journey?
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Schedule a consultation with Dr. Alex Carter and take the first step towards comprehensive cancer care.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="flex items-center gap-2 bg-[#C9A227] text-[#1E3A5F] px-8 py-4 rounded-full font-bold hover:shadow-lg hover:shadow-[#C9A227]/30 transition-all"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment
              </Link>
              <a
                href="tel:+15550198234"
                className="flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-medium hover:bg-white/20 transition-all border border-white/20"
              >
                Call +1 (555) 019-8234
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}