
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BeforeAfter from '../components/BeforeAfter';

interface Project {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  link: string;
  tags: string[];
  description: string;
  role: string;
  software: string[];
}

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const projects: Project[] = [
    { 
      id: 1, 
      title: 'Pepsi Changed Everything', 
      subtitle: 'Brand Documentary & Analysis', 
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=1200', 
      link: 'https://drive.google.com/file/d/1OM7-KL36CxA5-uq1H0crAqU2Z9a3h8bX/view?usp=drivesdk',
      tags: ['Documentary', 'Branding'],
      description: "A deep dive into Pepsi's cultural impact and branding evolution. This project required precise pacing to maintain viewer engagement across a 15-minute narrative.",
      role: "Lead Editor & Sound Designer",
      software: ["Premiere Pro", "After Effects"]
    },
    { 
      id: 2, 
      title: 'Inside Tencent', 
      subtitle: 'Corporate Tech Deep Dive', 
      image: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&q=80&w=1200', 
      link: 'https://drive.google.com/file/d/1-1Re64ckQvYnh8W3RcDI5E4BIGrfhhfd/view?usp=drivesdk',
      tags: ['Tech', 'Corporate'],
      description: "Exploring the inner workings of one of the world's largest tech giants. Focused on clean, professional transitions and high-end data visualization overlays.",
      role: "Post-Production Supervisor",
      software: ["Premiere Pro", "DaVinci Resolve"]
    },
    { 
      id: 3, 
      title: '72 Days in Ice', 
      subtitle: 'Adventure Cinematic Film', 
      image: 'https://images.unsplash.com/photo-1516641396056-0ce60a85d43f?auto=format&fit=crop&q=80&w=1200', 
      link: 'https://drive.google.com/file/d/1BP_HKkqXRxDSV9rZ6La3MBR0LjOZwQoj/view?usp=drivesdk',
      tags: ['Adventure', 'Cinematic'],
      description: "An emotionally charged survival story. The edit focuses on rhythmic tension and atmosphere, utilizing extreme color grading to emphasize the cold environments.",
      role: "Cinematic Editor",
      software: ["DaVinci Resolve", "After Effects"]
    },
    { 
      id: 4, 
      title: 'Real Video Editing', 
      subtitle: 'The Craft of Post-Production', 
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200', 
      link: 'https://drive.google.com/file/d/1fCJ9bq8yJ6Sd9Z9fdostgXCryYsCTdg5/view?usp=drivesdk',
      tags: ['Educational', 'Post-Pro'],
      description: "A meta-look at the editing process. This project showcases advanced multi-cam editing and complex timeline management for educational audiences.",
      role: "Editor & Content Strategist",
      software: ["Premiere Pro", "Audition"]
    },
    { 
      id: 5, 
      title: 'Fast Fashion', 
      subtitle: 'Sustainability Investigation', 
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1200', 
      link: 'https://drive.google.com/file/d/1i4J7lIlnbtkghtjJlORBsgUps1D2V9oa/view?usp=drivesdk',
      tags: ['Documentary', 'Impact'],
      description: "A hard-hitting investigative piece. Uses aggressive jump-cuts and archival footage to create a sense of urgency and social awareness.",
      role: "Lead Documentary Editor",
      software: ["Premiere Pro", "Photoshop"]
    },
    { 
      id: 6, 
      title: 'Football at Its Peak', 
      subtitle: 'Cinematic Sports Highlights', 
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1200', 
      link: 'https://drive.google.com/file/d/1xb53N1zKJ3_dusDcfix59ZwV67hpJFJN/view?usp=drivesdk',
      tags: ['Sports', 'Motion'],
      description: "High-energy sports montage. Focuses on frame-perfect synchronization with music and dynamic speed-ramping to capture the peak of athletic performance.",
      role: "Action Editor & VFX Artist",
      software: ["After Effects", "Premiere Pro"]
    },
  ];

  const gradedImage = "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1600";
  const rawImage = "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1600&sat=-60&con=-40&bri=10";

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  return (
    <section id="work" className="py-32 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-cyan-400 font-bold tracking-widest text-xs uppercase mb-4 block">Selected Works</span>
            <h2 className="text-5xl font-bold text-white tracking-tight underline decoration-cyan-400/30 decoration-8 underline-offset-8">6 Premium Projects</h2>
            <p className="mt-6 text-white/40 max-w-lg font-light">Explore Jawad's cinematic portfolio. Click on a project card to view its deep-dive details below.</p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div key={project.id} onClick={() => handleProjectClick(project)}>
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>

        {/* Dynamic Detail Section at the Bottom of Work */}
        <AnimatePresence mode="wait">
          {selectedProject && (
            <motion.div 
              ref={detailRef}
              key={selectedProject.id}
              initial={{ opacity: 0, y: 50, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: 50, height: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-32 glass rounded-[60px] p-10 md:p-20 relative overflow-hidden border border-white/5"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-10 right-10 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors z-30"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="grid lg:grid-cols-2 gap-20 items-center">
                <div className="relative group">
                   <div className="relative aspect-video rounded-[32px] overflow-hidden">
                      <img src={selectedProject.image} className="w-full h-full object-cover" alt={selectedProject.title} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                   </div>
                   <div className="absolute -bottom-6 -right-6 glass p-6 rounded-[24px] hidden md:block">
                      <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Project ID</div>
                      <div className="text-xl font-bold text-cyan-400">#00{selectedProject.id}</div>
                   </div>
                </div>

                <div>
                   <span className="text-purple-400 font-bold tracking-[0.4em] text-[10px] uppercase mb-4 block">Project Detail</span>
                   <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">{selectedProject.title}</h3>
                   <div className="flex flex-wrap gap-3 mb-10">
                      {selectedProject.tags.map(tag => (
                        <span key={tag} className="glass px-4 py-2 rounded-full text-xs text-white/70">{tag}</span>
                      ))}
                   </div>
                   <p className="text-white/50 text-xl font-light leading-relaxed mb-10">
                      {selectedProject.description}
                   </p>
                   
                   <div className="grid grid-cols-2 gap-10 border-t border-white/5 pt-10">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-white/30 block mb-2">My Role</span>
                        <span className="text-white font-medium">{selectedProject.role}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-white/30 block mb-2">Software Stack</span>
                        <div className="flex gap-2">
                           {selectedProject.software.map(s => (
                             <span key={s} className="text-cyan-400 text-sm font-bold">{s}</span>
                           ))}
                        </div>
                      </div>
                   </div>

                   <a 
                     href={selectedProject.link} 
                     target="_blank" 
                     className="mt-12 inline-flex items-center gap-4 bg-white text-black px-10 py-5 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-2xl"
                   >
                     Launch Project Video
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                     </svg>
                   </a>
                </div>
              </div>
              
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400/10 blur-[120px] rounded-full z-0 pointer-events-none" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cinematic Split Comparison */}
        <div className="mt-48 pt-24 border-t border-white/5">
          <div className="text-center mb-16">
            <span className="text-purple-400 text-[10px] tracking-widest uppercase mb-4 block">Process & Craft</span>
            <h3 className="text-4xl font-bold mb-4 tracking-tight">Precision Color Grading</h3>
            <p className="text-white/40 max-w-xl mx-auto text-lg font-light leading-relaxed">Drag the slider to reveal the transformation from flat LOG footage to the final cinematic grade.</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <BeforeAfter 
              beforeUrl={rawImage}
              afterUrl={gradedImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 60, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ 
        type: 'spring', 
        stiffness: 70, 
        damping: 15, 
        mass: 1,
        delay: index * 0.1,
        duration: 0.8 
      }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      className="group block cursor-pointer"
    >
      <div className="relative glass p-3 rounded-[32px] overflow-hidden mb-6 transition-all duration-500 group-hover:shadow-[0_20px_60px_rgba(34,211,238,0.15)] group-hover:bg-white/10">
        <div className="relative aspect-video rounded-[24px] overflow-hidden bg-white/5">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 animate-pulse" />
          
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover relative z-10 transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
            loading="lazy"
          />

          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center duration-500 z-20">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            <div className="relative z-10 w-16 h-16 rounded-full bg-white/10 backdrop-blur-2xl border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div className="absolute bottom-6 flex flex-col items-center gap-1 opacity-0 group-hover:opacity-100 transition-all delay-100 translate-y-2 group-hover:translate-y-0">
              <span className="text-[10px] text-white/70 tracking-[0.4em] uppercase font-medium">View Details</span>
              <div className="h-px w-10 bg-cyan-400" />
            </div>
          </div>
        </div>
      </div>
      <div className="px-3">
        <div className="flex gap-2 mb-3">
          {project.tags.map(tag => (
            <span key={tag} className="text-[9px] text-cyan-400 font-bold uppercase tracking-widest bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-400/20">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors duration-300 uppercase tracking-tighter">{project.title}</h3>
        <p className="text-sm text-white/40 font-light italic">{project.subtitle}</p>
      </div>
    </motion.div>
  );
};

export default Portfolio;
