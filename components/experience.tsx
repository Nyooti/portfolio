'use client';

import { motion } from 'framer-motion';

const experiences = [
  {
    title: "IT Support Intern",
    company: "JOOUST (Industrial Attachment)",
    period: "2025",
    description: "Hands-on experience in computer maintenance, software installation, and networking. Managed shared subnets and provided remote support for institutional operations."
  },
  {
    title: "Web Developer / ICT Support",
    company: "Onest Developers",
    period: "2023 - 2024",
    description: "Developed and maintained organizational websites. Implemented data backup procedures and utilized Git for version control."
  }
];

export function Experience() {
  return (
    <section id="experience">
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Professional Journey</h2>
        <p className="text-slate-600 max-w-2xl">
          From academic excellence at JOOUST to practical application in 
          real-world ICT environments.
        </p>
      </div>
      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-8 border-l-2 border-slate-100"
          >
            <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-[9px] top-1" />
            <div className="mb-1 flex flex-wrap items-center gap-x-4">
              <h3 className="text-xl font-bold">{exp.title}</h3>
              <span className="text-sm font-medium text-blue-600">{exp.period}</span>
            </div>
            <p className="text-slate-500 font-medium mb-2">{exp.company}</p>
            <p className="text-slate-600 max-w-3xl leading-relaxed">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
