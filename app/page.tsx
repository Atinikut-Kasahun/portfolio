"use client";
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import ExperienceCard from '@/components/ExperienceCard';
import ProjectCard from '@/components/ProjectCard';

const experiences = [
  {
    date: "2024 — PRESENT",
    title: "Senior Fullstack Developer",
    company: "Freelance",
    description: "Architecting and developing high-performance web applications using Next.js and Tailwind CSS. Leading the transition to server-side components to improve SEO and load speeds for e-commerce clients.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion", "PostgreSQL"]
  },
  {
    date: "2022 — 2024",
    title: "Lead Frontend Engineer",
    company: "Creative Studio",
    description: "Spearheaded the development of a custom UI library used across 15+ internal products. Mentored junior developers and conducted code reviews to ensure accessibility standards (WCAG) were met.",
    tech: ["React", "Storybook", "Styled Components", "Jest"]
  },
  {
    date: "2021 — 2022",
    title: "Web Developer",
    company: "Tech Solutions",
    description: "Built and maintained responsive websites for diverse clients. Collaborated closely with designers to translate Figma mockups into pixel-perfect, interactive code using modern CSS techniques.",
    tech: ["JavaScript", "React", "Node.js", "MongoDB", "Sass"]
  },
  {
    date: "2019 — 2021",
    title: "Junior Web Developer",
    company: "Startup Hub",
    description: "Contributed to the development of a real-time dashboard for data visualization. Optimized legacy code which resulted in a 30% reduction in initial page load time.",
    tech: ["HTML & CSS", "JavaScript", "PHP", "MySQL"]
  }
];

const projects = [
  {
    title: "Build a Spotify Connected App",
    description: "Video course that teaches how to build a web app with the Spotify Web API. Topics covered include REST APIs, user auth flows, and Node.",
    tech: ["React", "Express", "Spotify API", "Node"],
    image: "/download.jpg",
    link: "#"
  },
  {
    title: "Personal Portfolio v1",
    description: "An earlier iteration of my portfolio site focused on minimalist design and high-performance animations using GSAP.",
    tech: ["Next.js", "GSAP", "Tailwind"],
    image: "/download2.png",
    link: "#"
  }
];

export default function Home() {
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
          <Header activeSection={activeSection} />

          <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
            {/* Expanded About Section */}
            <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only mb-4">About</h2>
              <div className="space-y-4 text-slate-400">
                <p>
                  Back in 2019, I decided to try my hand at creating a simple website for a local business—that spark of curiosity quickly turned into a deep-seated passion for web engineering. Fast-forward to today, and I’ve had the privilege of building software for a
                  <span className="text-slate-200 font-medium"> startup hub</span>, a
                  <span className="text-slate-200 font-medium"> creative agency</span>, and a variety of
                  <span className="text-slate-200 font-medium"> global freelance clients</span>.
                </p>
                <p>
                  My primary focus these days is building accessible, high-performance digital products that bridge the gap between design and engineering. I thrive at the intersection of
                  <span className="text-slate-200 font-medium"> polished aesthetics</span> and
                  <span className="text-slate-200 font-medium"> robust backend logic</span>, ensuring that every line of code I write adds value to the end-user experience.
                </p>
                <p>
                  When I’m not at my computer, I’m usually exploring the latest in creative technology, contributing to open-source projects, or perfecting my craft in UI/UX design. I believe that the best digital experiences are not just functional, but
                  <span className="text-slate-200 font-medium"> human-centric</span> and inclusive of everyone.
                </p>
              </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 mb-8 lg:sr-only">Experience</h2>
              <div className="group/list">
                {experiences.map((exp, index) => (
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
                {projects.map((project, index) => (
                  <ProjectCard key={index} {...project} />
                ))}
              </div>
            </section>

            {/* Footer Attribution */}
            <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
              <p>
                Built with <span className="text-slate-400">Next.js</span> and <span className="text-slate-400">Tailwind CSS</span>, deployed with Vercel. All text is set in the Inter typeface.
              </p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}