'use client';

import { motion } from 'framer-motion';
import { Code2, Palette, Terminal, Globe, Cpu, Database } from 'lucide-react';

const skills = [
  { name: 'Infrastructure & Support', icon: Terminal, description: 'Hardware maintenance, OS upgrades, and remote access troubleshooting.' },
  { name: 'Networking', icon: Globe, description: 'Wi-Fi setup, RJ45 crimping, and network simulation using Cisco Packet Tracer.' },
  { name: 'System Development', icon: Code2, description: 'Building ERP and Inventory Management Systems (KIMS) with Python and PHP.' },
  { name: 'Database Design', icon: Database, description: 'Expertise in MySQL schema design and backend logic for organizational efficiency.' },
  { name: 'Cybersecurity', icon: Cpu, description: 'CISCO certified in cybersecurity administration and fundamentals.' },
  { name: 'Problem Solving', icon: Palette, description: 'A reflective and curious approach to technical challenges and digital transformation.' },
];

export function Skills() {
  return (
    <section id="skills">
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Expertise</h2>
        <p className="text-slate-600 max-w-2xl">
          A comprehensive set of skills acquired through years of building 
          production-ready applications and solving complex technical challenges.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-2xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/30 transition-all group"
          >
            <skill.icon className="mb-4 text-slate-400 group-hover:text-blue-600 transition-colors" size={24} />
            <h3 className="font-semibold mb-2">{skill.name}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{skill.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
