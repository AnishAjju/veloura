"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export function TestimonialSection() {
  const testimonials = [
    {
      name: "Priya R.",
      service: "Hair Fall Treatment",
      text: "I was struggling with severe hair fall for years. The PRP treatment at Veloura completely changed my life. The doctors are so patient and the clinic is incredibly hygienic.",
      rating: 5,
    },
    {
      name: "Arun K.",
      service: "Acne Scar Reduction",
      text: "The laser treatment for my acne scars worked wonders. After just 3 sessions, my skin looks so much clearer. Highly recommend their personalized care.",
      rating: 5,
    },
    {
      name: "Meera S.",
      service: "Anti-Aging Solutions",
      text: "A truly premium experience. From the consultation to the final result, everything was handled with utmost professionalism. I feel years younger!",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-brand-gold tracking-widest uppercase mb-3">
            Patient Stories
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-brand-charcoal mb-6">
            Real Results, Real Confidence
          </h3>
          <p className="text-lg text-brand-text">
            Don't just take our word for it. Hear what our patients have to say about their transformational journey with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-brand-beige rounded-2xl p-8 relative shadow-sm hover:shadow-md transition-shadow"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-brand-gold/20" />
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-brand-text italic mb-8 relative z-10 leading-relaxed text-lg">
                "{testimonial.text}"
              </p>
              <div>
                <h4 className="text-brand-charcoal font-bold">{testimonial.name}</h4>
                <p className="text-brand-gold-dark text-sm">{testimonial.service}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
