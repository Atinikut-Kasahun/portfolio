"use client";
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import ExperienceCard from '@/components/ExperienceCard';
import ProjectCard from '@/components/ProjectCard';

import { Project, SocialLink, Experience } from '@/lib/data';

interface HomeClientProps {
  about: string;
  name: string;
  title: string;
  tagline: string;
  experience: Experience[];
  projects: Project[];
  socialLinks: SocialLink[];
  footerText: string;
}

export default function HomeClient({ about, name, title, tagline, experience, projects, socialLinks, footerText }: HomeClientProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -45% 0px",
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    ["about", "experience", "projects"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative bg-[#0a192f] leading-relaxed text-slate-400 selection:bg-teal-300 selection:text-teal-900 antialiased">
      {/* Background Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition duration-300 lg:absolute"
        style={{
          background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(29, 78, 216, 0.15), transparent 80%)`
        }}
      />

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Header 
            activeSection={activeSection} 
            socialLinks={socialLinks} 
            name={name}
            title={title}
            tagline={tagline}
          />

          <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
            {/* About Section */}
            <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only mb-4">About</h2>
              <div className="space-y-4 text-slate-400">
                {about.split('\n\n').map((paragraph, idx) => {
                  const formattedText = paragraph.replace(
                    /\*\*(.*?)\*\*/g,
                    '<span class="font-medium text-slate-200">$1</span>'
                  );
                  return <p key={idx} dangerouslySetInnerHTML={{ __html: formattedText }}></p>;
                })}
              </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 mb-8 lg:sr-only">Experience</h2>
              <div className="group/list">
                {experience.map((exp, index) => (
                  <ExperienceCard key={index} {...exp} />
                ))}
              </div>

              <div className="mt-12">
                <a className="inline-flex items-center font-medium leading-tight text-slate-200 group" href="/resume.pdf">
                  <span className="border-b border-transparent pb-px transition group-hover:border-teal-300">View Full Résumé</span>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="ml-1 inline-block h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true">
                    <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd"></path>
                  </svg>
                </a>
              </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 mb-8 lg:sr-only">Projects</h2>
              <div className="group/list">
                {projects.map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
              </div>
            </section>

            {/* Footer */}
            <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
              <p>{footerText}</p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
