'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { usePostHog } from 'posthog-js/react';

const projects = [
  {
    title: "Face Recognition Attendance",
    description: "Machine learning-based application developed using Python and OpenCV for automated class attendance tracking. Final Year Project at JOOUST.",
    tags: ["Python", "OpenCV", "Streamlit"],
    image: "/attendance.jpg",
  },
  {
    title: "Chama App",
    description: "A financial management system for investment groups (Chamas) to track contributions, loans, and dividends among members.",
    tags: ["PHP", "MySQL", "FinTech"],
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Hospital Management System",
    description: "A secure system for managing patient records, appointments, and medical inventory to improve healthcare delivery.",
    tags: ["Python", "Database Design", "Healthcare IT"],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Rental Management System",
    description: "A comprehensive platform for property owners to manage tenants, track payments, and handle maintenance requests efficiently.",
    tags: ["PHP", "MySQL", "System Development"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Movie Recommender",
    description: "A personalized recommendation engine that suggests movies based on user preferences and viewing history using collaborative filtering.",
    tags: ["Python", "Machine Learning", "Data Science"],
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Music Recommender",
    description: "An intelligent system that analyzes listening patterns to suggest new tracks and artists to users.",
    tags: ["Python", "AI", "Music Tech"],
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Inventory Management (KIMS)",
    description: "A system designed to streamline organizational inventory tracking and database management for Kenyan institutions.",
    tags: ["PHP", "MySQL", "System Design"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "E-Commerce Website",
    description: "Full-stack e-commerce platform built using React and Node.js, focusing on performance, usability, and scalability.",
    tags: ["React", "Node.js", "Full-stack"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800",
  }
];

export function Projects() {
  const posthog = usePostHog();

  const trackProjectClick = (title: string, type: 'live' | 'github') => {
    posthog.capture('project_link_clicked', {
      project_title: title,
      link_type: type
    });
  };

  return (
    <section id="projects">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold mb-4">Selected Projects</h2>
          <p className="text-slate-600 max-w-2xl">
            A collection of projects that showcase my technical abilities and 
            problem-solving approach.
          </p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-slate-100">
              <img 
                src={project.image} 
                alt={project.title}
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <a 
                  href="#" 
                  onClick={() => trackProjectClick(project.title, 'github')}
                  className="p-2 bg-white rounded-full hover:bg-slate-100 transition-colors"
                >
                  <Github size={20} />
                </a>
                <a 
                  href="#" 
                  onClick={() => trackProjectClick(project.title, 'live')}
                  className="p-2 bg-white rounded-full hover:bg-slate-100 transition-colors"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>
            <div className="flex gap-2 mb-3">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-slate-100 rounded text-slate-500">
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="text-xl font-bold mb-2">{project.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{project.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
