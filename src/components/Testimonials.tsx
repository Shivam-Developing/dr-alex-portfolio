'use client';

import { motion } from 'framer-motion';
import { Star, Quote, ThumbsUp, Heart, Shield } from 'lucide-react';

const testimonials = [
  {
    name: 'Kanu Pareek',
    text: "My father was diagnosed with esophageal cancer. As a family, we were very afraid of treatment, but Dr. Carter's clear explanation and hospital support was excellent. The treatment was handled with great care and professionalism.",
    rating: 5,
    date: '2 weeks ago',
    avatar: 'KP',
  },
  {
    name: 'Priya Sharma',
    text: "Dr. Alex Carter is an exceptional doctor. My mother's breast cancer treatment was handled with so much care. The precision and expertise in radiation therapy made all the difference. Highly recommend!",
    rating: 5,
    date: '1 month ago',
    avatar: 'PS',
  },
  {
    name: 'Rajesh Kumar',
    text: "We were referred to Dr. Carter for my father's prostate cancer treatment. His knowledge and the advanced technology used made us feel confident throughout the treatment. The results have been remarkable.",
    rating: 5,
    date: '3 weeks ago',
    avatar: 'RK',
  },
  {
    name: 'Anita Verma',
    text: "Being diagnosed with cervical cancer was devastating, but Dr. Carter made the journey bearable. His expertise in radiation therapy and the compassionate care from the entire team made all the difference.",
    rating: 5,
    date: '1 month ago',
    avatar: 'AV',
  },
];

const ratingBreakdown = [
  { stars: 5, percentage: 94 },
  { stars: 4, percentage: 4 },
  { stars: 3, percentage: 2 },
  { stars: 2, percentage: 0 },
  { stars: 1, percentage: 0 },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-[#152A45] via-[#1E3A5F] to-[#2B7A78]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A227] font-medium uppercase tracking-wider">Testimonials</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-2">
            What Our Patients Say
          </h2>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto text-lg">
            Real experiences from patients who received exceptional care at our facility
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Rating Summary Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20"
          >
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-6xl font-bold text-white mb-2">4.9</p>
              <p className="text-white/70">out of 5</p>
              <p className="text-white/60 text-sm mt-2">Based on 186 reviews</p>
            </div>

            <div className="space-y-3">
              {ratingBreakdown.map((rating) => (
                <div key={rating.stars} className="flex items-center gap-3">
                  <span className="text-white/80 text-sm w-12">{rating.stars} ★</span>
                  <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${rating.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="h-full bg-[#C9A227] rounded-full"
                    />
                  </div>
                  <span className="text-white/80 text-sm w-12">{rating.percentage}%</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-white/70 text-sm mb-4">Share your experience</p>
              <button className="w-full bg-[#C9A227] text-[#1E3A5F] py-3 rounded-xl font-semibold hover:bg-[#E8C547] transition-colors">
                Write a Review
              </button>
            </div>
          </motion.div>

          {/* Testimonial Cards */}
          <div className="lg:col-span-2 space-y-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 card-hover"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center shrink-0">
                    <span className="text-white font-bold">{testimonial.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-bold text-slate-800">{testimonial.name}</h4>
                        <p className="text-sm text-slate-700">{testimonial.date}</p>
                      </div>
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                    <div className="relative">
                      <Quote className="absolute -top-2 -left-2 w-8 h-8 text-[#1E3A5F]/10" />
                      <p className="text-slate-600 leading-relaxed pl-6">{testimonial.text}</p>
                    </div>
                    <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100">
                      <button className="flex items-center gap-2 text-slate-600 hover:text-[#C9A227] transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        <span className="text-sm">Helpful</span>
                      </button>
                      <button className="flex items-center gap-2 text-slate-600 hover:text-[#C9A227] transition-colors">
                        <Heart className="w-4 h-4" />
                        <span className="text-sm">Like</span>
                      </button>
                      <button className="flex items-center gap-2 text-slate-600 hover:text-[#C9A227] transition-colors">
                        <Shield className="w-4 h-4" />
                        <span className="text-sm">Report</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.a
              href="https://g.page/dr-alex-carter/review"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="block text-center text-white hover:text-white transition-colors"
            >
              Read all reviews on Google →
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}