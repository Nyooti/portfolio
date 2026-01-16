import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-32">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </div>
      <footer className="py-12 text-center text-slate-500 border-t border-slate-100">
        <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
      </footer>
    </main>
  );
}
