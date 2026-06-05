"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PhoneCall, CalendarCheck, CheckCircle2 } from "lucide-react";

export function BookingSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="booking" className="py-24 bg-brand-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* Info Side */}
          <div className="lg:w-2/5 bg-brand-charcoal p-10 lg:p-16 text-white flex flex-col justify-center">
            <h3 className="text-3xl font-bold mb-6">Book Your Visit</h3>
            <p className="text-brand-soft/80 mb-10 leading-relaxed text-lg">
              Take the first step towards healthier skin and hair. Book your appointment online or call us directly.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-brand-gold/20 p-3 rounded-full mr-4">
                  <CalendarCheck className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Online Booking</h4>
                  <p className="text-brand-soft/70">Available 24/7. Instant confirmation.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-brand-gold/20 p-3 rounded-full mr-4">
                  <PhoneCall className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Call for Appointment</h4>
                  <p className="text-brand-soft/70">+91 98765 43210</p>
                  <p className="text-brand-soft/70 text-sm">Mon-Sat, 9:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-10 lg:p-16">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-10"
              >
                <div className="bg-green-100 p-4 rounded-full mb-6">
                  <CheckCircle2 className="w-16 h-16 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-brand-charcoal mb-2">Request Received!</h3>
                <p className="text-brand-text max-w-sm">
                  Thank you for choosing Veloura. Our team will call you shortly to confirm your appointment time.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-bold text-brand-charcoal mb-8">Online Appointment Form</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-medium text-brand-text">Full Name</label>
                    <input required type="text" id="name" className="w-full px-4 py-3 rounded-xl border border-brand-soft bg-brand-beige/50 focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-sm font-medium text-brand-text">Phone Number</label>
                    <input required type="tel" id="phone" className="w-full px-4 py-3 rounded-xl border border-brand-soft bg-brand-beige/50 focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="service" className="block text-sm font-medium text-brand-text">Select Service</label>
                  <select required id="service" defaultValue="" className="w-full px-4 py-3 rounded-xl border border-brand-soft bg-brand-beige/50 focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all appearance-none">
                    <option value="" disabled>Choose a treatment...</option>
                    <option value="hair-fall">Hair Fall Treatment</option>
                    <option value="hair-transplant">Hair Transplant Consult</option>
                    <option value="dandruff">Dandruff & Scalp Care</option>
                    <option value="acne">Acne & Skin Care</option>
                    <option value="anti-aging">Anti-Aging Solutions</option>
                    <option value="other">Other/General Consultation</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="date" className="block text-sm font-medium text-brand-text">Preferred Date</label>
                    <input required type="date" id="date" className="w-full px-4 py-3 rounded-xl border border-brand-soft bg-brand-beige/50 focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="time" className="block text-sm font-medium text-brand-text">Preferred Time</label>
                    <input required type="time" id="time" className="w-full px-4 py-3 rounded-xl border border-brand-soft bg-brand-beige/50 focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all" />
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <button type="submit" className="flex-1 bg-brand-gold hover:bg-brand-gold-dark text-white font-medium py-4 px-8 rounded-xl transition-all shadow-md hover:shadow-lg flex justify-center items-center">
                    Book Online
                  </button>
                  <a href="tel:+919876543210" className="flex-1 bg-white border border-brand-soft hover:bg-brand-soft text-brand-charcoal font-medium py-4 px-8 rounded-xl transition-all flex justify-center items-center">
                    <PhoneCall className="w-5 h-5 mr-2" />
                    Call Us
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
