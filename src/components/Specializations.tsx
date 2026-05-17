'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Brain, Heart, Wind, Droplet, Star, Sparkles, Stethoscope, Activity, ArrowRight, ShieldCheck } from 'lucide-react';

const cancerTypes = [
  {
    icon: Brain,
    name: 'Brain Tumor',
    color: '#1E3A5F',
    description: 'Advanced treatment for brain tumors using precision radiation therapy',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=400',
  },
  {
    icon: Heart,
    name: 'Head & Neck Cancer',
    color: '#2B7A78',
    description: 'Targeted therapy for head and neck malignancies',
    image: 'https://www.freepik.com/free-photo/male-medical-figure-with-sore-throat-coronavirus-cells_7511423.htm#fromView=keyword&page=1&position=0&uuid=2ad001bb-442e-4789-86f2-2fd4f62a7a09&query=Head+and+neck+cancer',
  },
  {
    icon: Sparkles,
    name: 'Breast Cancer',
    color: '#2B7A78',
    description: 'Precision treatment with breast-conserving therapy options',
    image: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/2ccb672002b4485b58a9e280ae21cce72fea611b.jpg',
  },
  {
    icon: Star,
    name: 'Prostate Cancer',
    color: '#C9A227',
    description: 'Advanced radiation techniques for prostate cancer',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=400',
  },
  {
    icon: Wind,
    name: 'Lung Cancer',
    color: '#C9A227',
    description: 'Cutting-edge treatment including SBRT for lung cancer',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=400',
  },
  {
    icon: Droplet,
    name: 'Gastrointestinal',
    color: '#1E3A5F',
    description: 'Expert care for GI cancers with advanced techniques',
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=400',
  },
  {
    icon: Activity,
    name: 'Cervical Cancer',
    color: '#2B7A78',
    description: 'Advanced treatment with brachytherapy options',
    image: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/9655bf769ad97c520c6776c46bcaf94290d1baac.jpg',
  },
  {
    icon: ShieldCheck,
    name: 'Lymphoma',
    color: '#C9A227',
    description: 'Expert management of Hodgkin and non-Hodgkin lymphoma',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400',
  },
  {
    icon: Droplet,
    name: 'Esophageal Cancer',
    color: '#C9A227',
    description: 'Comprehensive treatment for esophageal cancer',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=400',
  },
  {
    icon: Activity,
    name: 'Urinary Bladder',
    color: '#1E3A5F',
    description: 'Comprehensive bladder cancer treatment protocol',
    image: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/b81c7586dc2b385daf0b615237da708eff285d37.jpg',
  },
  {
    icon: Heart,
    name: 'Uterine Cancer',
    color: '#2B7A78',
    description: 'Specialized treatment for gynecological cancers',
    image: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/07e44876e463f4b17679189fa2059a4075b38b00.jpg',
  },
  {
    icon: Star,
    name: 'Soft Tissue Sarcomas',
    color: '#1E3A5F',
    description: 'Multidisciplinary approach for sarcomas',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=400',
  },
];

export default function Specializations() {
  return (
    <section id="specializations" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-amber-50 rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#C9A227]/10 text-[#C9A227] font-semibold text-sm uppercase tracking-wider mb-4">
            Specialized Care
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mt-2">
            Comprehensive Cancer Treatment
          </h2>
          <div className="w-20 h-1.5 bg-[#C9A227] mx-auto mt-6 rounded-full" />
          <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            Personalized treatment plans using state-of-the-art radiation therapy for all major cancer types.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cancerTypes.map((cancer, index) => (
            <motion.div
              key={cancer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={cancer.image}
                  alt={cancer.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md bg-white/20 border border-white/30"
                  >
                    <cancer.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#C9A227] transition-colors">
                  {cancer.name}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {cancer.description}
                </p>
                <div className="flex items-center text-[#1E3A5F] font-bold text-sm group-hover:translate-x-2 transition-transform">
                  Learn more <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}