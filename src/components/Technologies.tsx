'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Zap, Eye, Target, Shield, Dna, Microscope, CheckCircle2 } from 'lucide-react';

const technologies = [
  {
    icon: Zap,
    title: 'IMRT',
    subtitle: 'Intensity-Modulated Radiation Therapy',
    image: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/d29ea138d3dd08b4108fcdb1b15a26d21c0228c0.jpg',
    description:
      'Advanced radiation technique that precisely shapes radiation beams to match the tumor\'s 3D shape, minimizing damage to healthy tissues.',
    features: ['Computer-optimized beam shaping', 'Multiple beam angles', 'Reduced side effects'],
    color: '#1E3A5F',
  },
  {
    icon: Eye,
    title: 'IGRT',
    subtitle: 'Image-Guided Radiation Therapy',
    image: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/9aded46a02aeea76ff90c7ee4b0bfa04cadfb520.jpg',
    description:
      'Uses imaging technology to precisely target tumors, allowing for real-time adjustments during treatment for enhanced accuracy.',
    features: ['Daily image guidance', 'Real-time tracking', 'Sub-millimeter precision'],
    color: '#2B7A78',
  },
  {
    icon: Target,
    title: 'SBRT',
    subtitle: 'Stereotactic Radiation Therapy',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600',
    description:
      'Non-invasive treatment that delivers high-dose radiation with extreme precision, often completing treatment in just a few sessions.',
    features: ['Fewer treatment sessions', 'Ultra-precise targeting', 'Minimal recovery time'],
    color: '#C9A227',
  },
  {
    icon: Shield,
    title: 'Immunotherapy',
    subtitle: 'Combined Treatment Approach',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=600',
    description:
      'Strategic combination of radiation therapy with immunotherapy to enhance the body\'s natural cancer-fighting abilities.',
    features: ['Enhanced immune response', 'Synergistic effects', 'Improved outcomes'],
    color: '#1E3A5F',
  },
  {
    icon: Dna,
    title: 'Precision Medicine',
    subtitle: 'Genomic Profiling',
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=600',
    description:
      'Personalized treatment based on genetic testing and molecular profiling of tumors for optimal therapeutic decisions.',
    features: ['DNA sequencing', 'Personalized protocols', 'Targeted therapy'],
    color: '#2B7A78',
  },
  {
    icon: Microscope,
    title: 'Advanced Diagnostics',
    subtitle: 'State-of-the-Art Imaging',
    image: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/cdd2a6e460787c427f9845c0e9155b9ad9c6b5ec.jpg',
    description:
      'Comprehensive diagnostic capabilities including PET-CT, MRI, and advanced pathology for accurate cancer staging.',
    features: ['PET-CT imaging', '3D tumor mapping', 'Accurate staging'],
    color: '#C9A227',
  },
];

export default function Technologies() {
  return (
    <section id="technologies" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="text-[#C9A227] font-bold uppercase tracking-[0.2em] text-sm mb-4 block">
              Innovation in Care
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight">
              Advanced Radiation <br />
              <span className="text-[#C9A227]">Technology</span>
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-slate-600 text-lg max-w-md lg:text-right"
          >
            We utilize the world's most sophisticated radiation oncology platforms to ensure the highest precision in cancer treatment.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[2.5rem] p-4 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-500 border border-slate-100 group"
            >
              <div className="relative h-64 rounded-[2rem] overflow-hidden mb-8">
                <Image
                  src={tech.image}
                  alt={tech.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <div className="absolute top-6 left-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
                    <tech.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>

              <div className="px-4 pb-6">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{tech.title}</h3>
                  <p className="text-[#C9A227] font-semibold text-sm uppercase tracking-wider">
                    {tech.subtitle}
                  </p>
                </div>

                <p className="text-slate-600 mb-8 leading-relaxed">
                  {tech.description}
                </p>

                <div className="space-y-4">
                  {tech.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-[#C9A227]" />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}