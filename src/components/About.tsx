'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { GraduationCap, Award, Users, BookOpen, Stethoscope, CheckCircle2 } from 'lucide-react';

const qualifications = [
  {
    icon: GraduationCap,
    title: 'MD Radiotherapy',
    institution: 'Medical College, San Francisco',
    description: 'Post-graduate degree in Radiation Oncology from a premier medical institution.',
  },
  {
    icon: Award,
    title: 'Senior Residency',
    institution: 'General Hospital, San Francisco',
    description: 'Advanced clinical training at USA\'s leading cancer research institute.',
  },
];

const stats = [
  { number: '15,000+', label: 'Patients Treated', icon: Users },
  { number: '18+', label: 'Years Experience', icon: BookOpen },
  { number: '5,000+', label: 'Radiation Sessions', icon: Stethoscope },
  { number: '4.9★', label: 'Patient Rating', icon: Award },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image and Creative Elements */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
              <Image
                src="/doctor-profile.png"
                alt="Dr. Alex Carter"
                width={600}
                height={700}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A5F]/40 to-transparent" />
            </div>

            {/* Decorative Background Pattern */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#C9A227]/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#2B7A78]/10 rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <span className="text-[#C9A227] font-bold uppercase tracking-[0.2em] text-sm mb-4 block">
                The Specialist
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Dedicated to <span className="text-[#C9A227]">Excellence</span> <br />
                in Cancer Care
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Dr. Alex Carter is a renowned Senior Radiation Oncologist with over 18 years of experience. 
                His commitment to precision oncology and patient-centric care has made him a trusted name in advanced cancer treatment.
              </p>
              
              <div className="space-y-4">
                {[
                  'Advanced Precision Radiation Therapy',
                  'Personalized Treatment Planning',
                  'Multidisciplinary Tumor Board Approach',
                  'Compassionate Patient Support'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#C9A227]" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {qualifications.map((qual, i) => (
                <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-[#C9A227]/30 transition-colors group">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <qual.icon className="w-6 h-6 text-[#C9A227]" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">{qual.title}</h4>
                  <p className="text-[#C9A227] text-xs font-bold mb-2">{qual.institution}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{qual.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats Section */}
        <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 text-center group hover:bg-white hover:shadow-xl transition-all duration-500"
            >
              <div className="inline-flex w-14 h-14 rounded-2xl bg-white shadow-sm items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <stat.icon className="w-7 h-7 text-[#C9A227]" />
              </div>
              <p className="text-4xl font-bold text-slate-900 mb-2">{stat.number}</p>
              <p className="text-slate-500 font-semibold text-sm uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}