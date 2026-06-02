
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassButton from '../components/GlassButton';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch("https://formspree.io/f/mlggjgog", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto glass rounded-[60px] p-10 md:p-20 relative overflow-hidden border border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          {/* Decorative Liquid Element */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-cyan-400/15 to-transparent blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse" />
          
          <div className="grid lg:grid-cols-2 gap-24 relative z-10">
            <div>
              <span className="text-cyan-400 font-bold tracking-widest text-[10px] uppercase mb-6 block">Collaboration</span>
              <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-[1.1]">Let's Create Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 italic">Unforgettable.</span></h2>
              <p className="text-white/40 text-xl font-light mb-12 max-w-md">
                Every frame is an opportunity. Let's discuss your vision and build a visual experience that lasts.
              </p>
              
              <div className="space-y-8">
                <a href="mailto:editorjawad4@gmail.com" className="flex items-center gap-6 group hover:translate-x-2 transition-transform duration-300">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border border-white/10 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/10 transition-all shadow-inner group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                    <svg className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-white/30 mb-1">Email Me</span>
                    <span className="text-lg text-white font-medium group-hover:text-cyan-400 transition-colors tracking-tight uppercase tracking-widest text-sm">Send a Direct Message</span>
                  </div>
                </a>
                
                <a href="https://wa.me/923325883253" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group hover:translate-x-2 transition-transform duration-300">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border border-white/10 group-hover:border-green-400/50 group-hover:bg-green-400/10 transition-all shadow-inner group-hover:shadow-[0_0_20px_rgba(74,222,128,0.3)]">
                    <svg className="w-6 h-6 text-green-400 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.675 1.438 5.662 1.439h.05c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-white/30 mb-1">WhatsApp Me</span>
                    <span className="text-lg text-white font-medium group-hover:text-green-400 transition-colors tracking-tight uppercase tracking-widest text-sm">Start a Real-time Chat</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="relative min-h-[400px]">
              <AnimatePresence mode="wait">
                {status !== 'success' ? (
                  <motion.form 
                    key="contact-form"
                    className="space-y-6" 
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-white/30 ml-4">Name</label>
                        <input 
                          id="name"
                          name="name"
                          type="text" 
                          required
                          placeholder="John Doe" 
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all focus:shadow-[0_0_20px_rgba(34,211,238,0.1)]"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-white/30 ml-4">Email</label>
                        <input 
                          id="email"
                          name="email"
                          type="email" 
                          required
                          placeholder="john@example.com" 
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all focus:shadow-[0_0_20px_rgba(34,211,238,0.1)]"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-white/30 ml-4">Project Brief</label>
                      <textarea 
                        id="message"
                        name="message"
                        rows={4}
                        required
                        placeholder="I'm looking for high-impact YouTube editing..." 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all resize-none focus:shadow-[0_0_20px_rgba(34,211,238,0.1)]"
                      />
                    </div>
                    
                    {status === 'error' && (
                      <motion.p 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className="text-red-400 text-xs text-center font-medium"
                      >
                        Something went wrong. Please try again or email me directly.
                      </motion.p>
                    )}

                    <GlassButton 
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full justify-center py-6 text-xl tracking-widest group overflow-hidden border border-white/20 hover:border-cyan-400/50"
                    >
                      <span className="relative z-10 font-black uppercase tracking-[0.3em]">
                        {status === 'submitting' ? 'Processing...' : 'Launch Project'}
                      </span>
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-r from-cyan-400/40 to-purple-400/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                    </GlassButton>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center p-6 space-y-6"
                    transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                  >
                    <div className="w-24 h-24 rounded-full bg-cyan-400/20 flex items-center justify-center border border-cyan-400/30 shadow-[0_0_40px_rgba(34,211,238,0.2)]">
                      <svg className="w-10 h-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-3xl font-bold text-white tracking-tight">Message Received</h3>
                      <p className="text-white/50 text-lg font-light leading-relaxed max-w-sm">
                        Thank you for your message. I’ll contact you within 5 hours.
                      </p>
                    </div>
                    <button 
                      onClick={() => setStatus('idle')}
                      className="text-[10px] uppercase tracking-[0.4em] text-cyan-400 font-bold hover:text-white transition-colors pt-4"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
