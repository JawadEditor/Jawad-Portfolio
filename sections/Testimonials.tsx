
import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    text: "Alex is hands down the best editor I've ever worked with. The attention to detail in sound design completely changed our brand's perception.",
    author: "Sarah Jenkins",
    role: "Marketing Director @ Volt Media"
  },
  {
    text: "The rhythm of the edit was perfect. Our engagement rates spiked by 40% on our latest campaign after switching to Alex's post-production.",
    author: "Markus Thorne",
    role: "Founder of Peak Automotive"
  },
  {
    text: "Truly cinematic. I felt like I was watching a Hollywood trailer, not just a travel vlog. Alex has a gift for visual storytelling.",
    author: "Elena Rossi",
    role: "Travel Influencer"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-cyan-400/5">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-20">Voices from the Scene</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              className="glass p-10 rounded-[40px] relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <div className="absolute top-8 right-10 text-6xl text-cyan-400/10 font-serif">“</div>
              <p className="text-xl text-white/80 leading-relaxed mb-8 relative z-10 italic">
                {t.text}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-400" />
                <div>
                  <h4 className="font-bold text-white">{t.author}</h4>
                  <p className="text-white/40 text-xs uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
