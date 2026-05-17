'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronDown, Calendar, Phone, ShieldCheck, Award, Clock, MapPin, Stethoscope } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-slate-900 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A5F] via-[#152A45] to-slate-900 opacity-90" />
        <div className="absolute inset-0 hero-pattern opacity-30" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-40 right-20 w-32 h-32 bg-[#C9A227]/10 rounded-full blur-2xl"
        />
        <motion.div
          animate={{
            y: [0, -25, 0],
            rotate: [0, 3, 0],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-40 left-1/4 w-24 h-24 bg-[#48cae4]/10 rounded-full blur-xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
              <span className="text-sm font-medium">American Board Certified</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              Dr. Alex{' '}
              <span className="text-[#C9A227]">Carter</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-xl sm:text-2xl text-white mb-4"
            >
              Senior Radiation Oncologist
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-lg text-white/90 mb-8 max-w-lg"
            >
              Advanced Radiation Therapy, Precision Oncology & Personalized Cancer Treatment
              Backed by 18+ Years of Clinical Experience
            </motion.p>

            {/* Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              {['MD Harvard Medical School', 'FASCO', 'Board Certified Medical Oncology'].map((cred) => (
                <span
                  key={cred}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm"
                >
                  <Award className="w-4 h-4 text-[#C9A227]" />
                  {cred}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="group flex items-center gap-2 bg-[#C9A227] text-[#1E3A5F] px-8 py-4 rounded-full font-bold hover:shadow-lg hover:shadow-[#C9A227]/30 transition-all"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment
              </Link>
              <a
                href="tel:+15550198234"
                className="flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-medium hover:bg-white/20 transition-all border border-white/20"
              >
                <Phone className="w-5 h-5" />
                +1 (555) 019-8234
              </a>
            </motion.div>

            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-12 flex flex-wrap gap-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#C9A227]" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Working Hours</p>
                  <p className="font-medium">10:00 AM - 09:00 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[#C9A227]" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Location</p>
                  <p className="font-medium">San Francisco, CA</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Doctor Image/Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative block z-20 mt-12 lg:mt-0"
          >
            <div className="relative max-w-md mx-auto">
              {/* Background Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#C9A227]/40 to-transparent rounded-full blur-3xl -z-10 animate-pulse" />
              
              <div className="relative rounded-[2rem] lg:rounded-[3rem] overflow-hidden border-4 border-white/20 shadow-2xl backdrop-blur-sm bg-white/10">
                <Image
                  src="/doctor-profile.png"
                  alt="Dr. Alex Carter"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                  priority
                />
                
                {/* Info Overlay on Image */}
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 bg-[#C9A227] rounded-full flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5 lg:w-6 lg:h-6 text-[#1E3A5F]" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg lg:text-xl leading-tight">18+ Years Experience</p>
                      <p className="text-white/80 text-xs lg:text-sm">Clinical Excellence in Oncology</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge - Hidden on very small screens */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -right-6 lg:-top-10 lg:-right-10 bg-white/10 backdrop-blur-md p-4 lg:p-6 rounded-2xl lg:rounded-3xl border border-white/20 shadow-xl hidden sm:block"
              >
                <div className="text-center">
                  <p className="text-[#C9A227] text-2xl lg:text-3xl font-bold">15K+</p>
                  <p className="text-white text-[10px] lg:text-xs font-medium uppercase tracking-tighter">Patients Treated</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}