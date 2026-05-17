'use client';

import { Phone, Mail, MapPin, Clock, Calendar, MessageCircle } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Specializations', href: '/specializations' },
  { name: 'Technologies', href: '/technologies' },
  { name: 'Contact', href: '/contact' },
];

const specializations = [
  'Brain Tumor',
  'Breast Cancer',
  'Lung Cancer',
  'Prostate Cancer',
  'Cervical Cancer',
  'Lymphoma',
];

export default function Footer() {
  return (
    <footer className="bg-[#1E3A5F] text-white pt-24 pb-12 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A227]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Section */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                <span className="text-white font-bold text-xl">AC</span>
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">Dr. Alex Carter</h3>
                <p className="text-[#C9A227] text-sm font-bold">Senior Radiation Oncologist</p>
              </div>
            </div>
            <p className="text-white/60 leading-relaxed text-sm">
              Providing world-class radiation therapy and precision oncology with a compassionate approach. Dedicated to improving patient outcomes through innovation.
            </p>
            <div className="flex gap-4">
              {/* Simplified social icons for footer */}
              {['Facebook', 'Twitter', 'LinkedIn', 'YouTube'].map((social) => (
                <a 
                  key={social} 
                  href="#" 
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#C9A227] transition-all group"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-white/20 group-hover:bg-white transition-colors rounded-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-8 relative inline-block">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-8 h-1 bg-[#C9A227] rounded-full" />
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#C9A227] hover:translate-x-2 transition-all flex items-center gap-2 group text-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Specializations */}
          <div>
            <h4 className="font-bold text-lg mb-8 relative inline-block">
              Expertise
              <div className="absolute -bottom-2 left-0 w-8 h-1 bg-[#C9A227] rounded-full" />
            </h4>
            <ul className="grid grid-cols-1 gap-4">
              {specializations.map((spec) => (
                <li key={spec} className="flex items-center gap-3 text-white/60 text-sm">
                  <div className="w-1 h-1 rounded-full bg-white/20" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-bold text-lg mb-8 relative inline-block">
              Contact
              <div className="absolute -bottom-2 left-0 w-8 h-1 bg-[#C9A227] rounded-full" />
            </h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="w-5 h-5 text-[#C9A227] shrink-0" />
                <span className="text-white/60 text-sm leading-relaxed">
                  123 Health Ave, Suite 400, San Francisco, CA 94103
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-[#C9A227] shrink-0" />
                <a href="tel:+15550198234" className="text-white/60 hover:text-white transition-colors text-sm font-bold">
                  +1 (555) 019-8234
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-[#C9A227] shrink-0" />
                <a href="mailto:contact@dralexcarter.example.com" className="text-white/60 hover:text-white transition-colors text-sm">
                  contact@dralexcarter.example.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Dr. Alex Carter. All rights reserved.
          </p>
          <div className="flex gap-8 text-white/40 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}