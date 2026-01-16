'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

export function Hero() {
  return (
    <section id="about" className="pt-24 md:pt-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Building <span className="text-blue-600">systems</span> that solve real problems.
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
            I'm Thomas Owino, an ICT professional and JOOUST graduate. 
            I bridge the gap between theoretical knowledge and practical 
            infrastructure, focusing on building reliable systems for 
            Kenyan institutions.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#projects" 
              className="px-6 py-3 bg-slate-900 text-white rounded-full font-medium flex items-center gap-2 hover:bg-slate-800 transition-colors"
            >
              View My Work <ArrowRight size={18} />
            </a>
            <div className="flex items-center gap-4 px-2">
              <a href="https://github.com/nyooti" target="_blank" className="text-slate-400 hover:text-slate-900 transition-colors"><Github size={20} /></a>
              <a href="https://www.linkedin.com/in/thomas-owino" target="_blank" className="text-slate-400 hover:text-slate-900 transition-colors"><Linkedin size={20} /></a>
              <a href="mailto:nyootitom@gmail.com" className="text-slate-400 hover:text-slate-900 transition-colors"><Mail size={20} /></a>
            </div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative aspect-square rounded-3xl bg-slate-100 overflow-hidden border-4 border-white shadow-2xl"
        >
          <img 
            src="/profile.jpg" 
            alt="Thomas Owino"
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback if image is missing
              e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
