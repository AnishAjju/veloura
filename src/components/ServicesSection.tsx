"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function ServicesSection() {
  const services = [
    {
      title: "Hair Fall Treatment",
      desc: "Advanced PRP and laser therapies to stop hair loss and stimulate regrowth.",
      originalPrice: "₹4,999",
      discountPrice: "₹1,999",
      popular: true,
    },
    {
      title: "Hair Transplant Consult",
      desc: "Comprehensive scalp analysis and customized planning for FUE/FUT procedures.",
      originalPrice: "₹2,500",
      discountPrice: "₹999",
      popular: false,
    },
    {
      title: "Dandruff & Scalp Care",
      desc: "Deep cleansing and medical grade treatments for chronic dandruff issues.",
      originalPrice: "₹3,499",
      discountPrice: "₹1,499",
      popular: false,
    },
    {
      title: "Acne & Skin Care",
      desc: "Targeted chemical peels and laser therapy for active acne and scar reduction.",
      originalPrice: "₹5,999",
      discountPrice: "₹2,499",
      popular: true,
    },
    {
      title: "Anti-Aging Solutions",
      desc: "Botox, fillers, and skin tightening treatments for a youthful, radiant glow.",
      originalPrice: "₹8,999",
      discountPrice: "₹3,999",
      popular: false,
    },
  ];

  return (
    <section id="services" className="py-24 bg-brand-beige relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-brand-gold tracking-widest uppercase mb-3">
            Our Treatments
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-brand-charcoal mb-6">
            Premium Care, Special Offers
          </h3>
          <p className="text-lg text-brand-text">
            Discover our range of advanced skin and hair treatments. Book today to avail our exclusive online discounts.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-sm border border-brand-soft">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-gold"></span>
            </span>
            <span className="text-brand-charcoal font-semibold">Special Highlight: <span className="text-brand-gold-dark font-bold">Free Scalp Checkup</span> on First Visit!</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border ${
                service.popular ? "border-brand-gold ring-1 ring-brand-gold/50 relative" : "border-brand-soft"
              }`}
            >
              {service.popular && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-brand-gold text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <h4 className="text-xl font-bold text-brand-charcoal mb-3">{service.title}</h4>
              <p className="text-brand-text mb-6 min-h-[48px]">{service.desc}</p>
              
              <div className="border-t border-brand-soft pt-6 mb-6">
                <div className="flex items-end gap-3 mb-2">
                  <span className="text-3xl font-bold text-brand-charcoal">{service.discountPrice}</span>
                  <span className="text-lg text-brand-text line-through mb-1">{service.originalPrice}</span>
                </div>
                <p className="text-sm text-green-600 font-medium bg-green-50 inline-block px-2 py-1 rounded">Save up to 60%</p>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-sm text-brand-text">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold mr-2 flex-shrink-0" />
                  Expert Consultation
                </li>
                <li className="flex items-center text-sm text-brand-text">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold mr-2 flex-shrink-0" />
                  Advanced Treatment Plan
                </li>
              </ul>

              <a
                href="#booking"
                className={`block w-full py-3 px-4 rounded-xl text-center font-medium transition-all ${
                  service.popular
                    ? "bg-brand-charcoal text-white hover:bg-brand-text"
                    : "bg-brand-beige text-brand-charcoal hover:bg-brand-soft"
                }`}
              >
                Claim Offer
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
