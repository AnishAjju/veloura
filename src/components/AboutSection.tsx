"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Users, Sparkles, Award } from "lucide-react";
import Image from "next/image";

export function AboutSection() {
  const stats = [
    { icon: <Award className="w-6 h-6 text-brand-gold" />, value: "10+", label: "Years Experience" },
    { icon: <Users className="w-6 h-6 text-brand-gold" />, value: "5000+", label: "Happy Patients" },
    { icon: <ShieldCheck className="w-6 h-6 text-brand-gold" />, value: "100%", label: "Safe & Hygienic" },
    { icon: <Sparkles className="w-6 h-6 text-brand-gold" />, value: "Advanced", label: "Technology" },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop"
              alt="Clinic Interior"
              fill
              className="object-cover"
            />
            {/* Overlay badge */}
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-brand-soft flex items-center gap-4">
              <div className="bg-brand-soft p-3 rounded-full text-brand-gold-dark">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-brand-text font-medium">Certified</p>
                <p className="text-lg font-bold text-brand-charcoal">Dermatologists</p>
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-brand-gold tracking-widest uppercase mb-3">
              About Veloura
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-brand-charcoal mb-6 leading-tight">
              Where Science Meets Beauty & Wellness.
            </h3>
            <p className="text-lg text-brand-text mb-6 leading-relaxed">
              At Veloura Skin & Hair Clinic, we believe that healthy skin and hair are the foundation of true confidence. Located in the heart of Coimbatore, our state-of-the-art facility is dedicated to providing personalized care tailored to your unique needs.
            </p>
            <p className="text-lg text-brand-text mb-10 leading-relaxed">
              Led by certified dermatologists, we combine medical expertise with advanced aesthetic technology to deliver safe, effective, and transformative results in a hygienic and welcoming environment.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="bg-brand-beige p-3 rounded-xl border border-brand-soft">
                    {stat.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-brand-charcoal">{stat.value}</h4>
                    <p className="text-sm text-brand-text">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
