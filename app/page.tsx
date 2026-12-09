'use client';

import React, { useEffect, useRef, useState } from 'react';

// --- CUSTOMIZE YOUR DATA HERE ---
const PROFILE = {
  name: 'Jim Lester Blanco',
  role: 'Full-Stack Developer & UI Engineer',
  bio: 'I craft fast, accessible, and refined web applications with Next.js, TypeScript, and modern cloud architecture.',
  location: 'Davao City, Philippines',
  email: 'jimlester.blanco@hcdc.edu.ph',
  github: 'https://github.com/jimlesterblanco-sketch',
  linkedin: 'https://www.linkedin.com/in/jim-lester-blanco-108b39452',
  avatarUrl: '/profile.jpg', // Place your portrait in `public/profile.jpg`
  resumeUrl: '/resume.pdf',  // Place your PDF in `public/resume.pdf`
};

const PROJECTS = [
  {
    title: 'Pulse Analytics',
    description:
      'Real-time SaaS dashboard tracking user retention and revenue metrics with sub-second query speeds.',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/jimlesterblanco-sketch/pulse-analytics',
  },
  {
    title: 'DevFlow CLI',
    description:
      'An open-source command-line tool that automates Git workflows and PR descriptions using local LLMs.',
    tech: ['Node.js', 'TypeScript', 'Commander'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
  {
    title: 'Lumina UI',
    description:
      'A lightweight, zero-dependency React component library focused on keyboard accessibility and fluid motion.',
    tech: ['React', 'CSS Modules', 'Storybook'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
];

const EXPERIENCE = [
  {
    role: 'Full-Stack Developer Intern',
    company: 'Tech Studio Davao',
    period: '2026 — Present',
    highlights: [
      'Built responsive Next.js and TypeScript web applications with REST and PostgreSQL backends.',
      'Improved Core Web Vitals and reduced page load latency by 35% through code-splitting and edge caching.',
    ],
  },
  {
    role: 'Freelance Web Developer',
    company: 'Self-Employed',
    period: '2024 — 2026',
    highlights: [
      'Designed and deployed custom business websites and dashboards for local clients using React and Tailwind CSS.',
      'Integrated relational databases, serverless contact workflows, and automated CI/CD deployments on Vercel.',
    ],
  },
];

const EDUCATION = [
  {
    degree: 'B.S. in Information Technology',
    institution: 'Holy Cross of Davao College',
    location: 'Sta. Ana Avenue, Davao City',
    period: '2025 — 2030',
    details:
      'Data Structures, Algorithms, Operating Systems, Distributed Systems, React Development, Database Management, and Cloud Computing.',
  },
  {
    degree: 'TVL — ICT Strand (Senior High School)',
    institution: 'University of the Immaculate Conception',
    location: 'Fr. Selga Street, Davao City',
    period: '2023 — 2025',
    details:
      'Web Development, Computer Networking, Object-Oriented Programming, and SQL Database Management.',
  },
  {
    degree: 'Junior High School',
    institution: 'Remedios C. Ortiz National High School',
    location: 'Island Garden City of Samal',
    period: '2022 — 2023',
    details: 'Foundational computing, mathematics, and digital literacy.',
  },
];

const SKILLS = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'PostgreSQL',
  'Prisma',
  'Vercel',
  'Docker',
  'Git',
];

// Smooth iOS-style scroll reveal wrapper
function RevealSection({
  children,
  id,
  className = '',
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`scroll-mt-28 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
    >
      {children}
    </section>
  );
}

export default function Portfolio() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const isDark = theme === 'dark';

  // Reusable iOS Liquid Glass card surface classes
  const glassCard = isDark
    ? 'bg-white/[0.045] border border-white/[0.12] backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.18)]'
    : 'bg-white/65 border border-white/80 backdrop-blur-2xl shadow-[0_8px_32px_rgba(15,23,42,0.07),inset_0_1px_1px_rgba(255,255,255,0.9)]';

  const glassPill = isDark
    ? 'bg-white/[0.06] border border-white/[0.14] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
    : 'bg-white/75 border border-black/[0.06] backdrop-blur-xl shadow-[0_2px_10px_rgba(0,0,0,0.03),inset_0_1px_0_rgba(255,255,255,0.9)]';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContactStatus('sending');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'YOUR_WEB3FORMS_ACCESS_KEY', // Replace with your Web3Forms key
          subject: `Portfolio Inquiry from ${contactForm.name}`,
          from_name: contactForm.name,
          name: contactForm.name,
          email: contactForm.email,
          message: contactForm.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setContactStatus('success');
        setContactForm({ name: '', email: '', message: '' });
      } else {
        setContactStatus('error');
      }
    } catch {
      setContactStatus('error');
    }
  };

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-700 selection:bg-sky-400/30 ${
        isDark ? 'bg-[#07090e] text-zinc-100' : 'bg-[#eef2f7] text-zinc-900'
      }`}
    >
      {/* --- LIQUID AMBIENT COLOR MESH (Refracted through the glass) --- */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className={`absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full blur-[130px] transition-opacity duration-700 ${
            isDark ? 'bg-sky-500/20' : 'bg-sky-400/30'
          }`}
        />
        <div
          className={`absolute right-[-10%] top-[22%] h-[480px] w-[480px] rounded-full blur-[140px] transition-opacity duration-700 ${
            isDark ? 'bg-indigo-500/20' : 'bg-indigo-300/35'
          }`}
        />
        <div
          className={`absolute bottom-[-12%] left-[25%] h-[500px] w-[560px] rounded-full blur-[140px] transition-opacity duration-700 ${
            isDark ? 'bg-teal-500/15' : 'bg-teal-300/30'
          }`}
        />
      </div>

      {/* --- FLOATING iOS DYNAMIC GLASS NAVBAR --- */}
      <header className="sticky top-4 z-40 mx-auto max-w-4xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${glassCard}`}
        >
          <a
            href="#"
            className="text-sm font-semibold tracking-tight transition-opacity hover:opacity-80"
          >
            {PROFILE.name}
          </a>

          <nav
            className={`hidden items-center gap-6 text-xs font-medium md:flex ${
              isDark ? 'text-zinc-300' : 'text-zinc-600'
            }`}
          >
            <a href="#projects" className="transition hover:text-sky-400">
              Projects
            </a>
            <a href="#experience" className="transition hover:text-sky-400">
              Experience
            </a>
            <a href="#resume" className="transition hover:text-sky-400">
              Resume
            </a>
            <a href="#education" className="transition hover:text-sky-400">
              Education
            </a>
            <a href="#skills" className="transition hover:text-sky-400">
              Tech Stack
            </a>
            <a href="#contact" className="transition hover:text-sky-400">
              Contact
            </a>
          </nav>

          <button
  onClick={button => setTheme(isDark ? 'light' : 'dark')}
  aria-label="Toggle color theme"
  className="relative inline-flex h-8 w-14 items-center rounded-full border border-black/10 bg-white/40 p-1 backdrop-blur-md transition-colors duration-300 dark:border-white/15 dark:bg-white/10"
>
  <span
    className={`flex h-6 w-6 transform items-center justify-center rounded-full bg-white text-slate-800 shadow-sm transition-transform duration-300 dark:bg-slate-900 dark:text-slate-100 ${
      isDark ? "translate-x-6" : "translate-x-0"
    }`}
  >
    {isDark ? (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    ) : (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2m-7.07-15.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    )}
  </span>
</button>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className="relative z-10 mx-auto max-w-4xl space-y-24 px-6 pb-28 pt-16">
        {/* HERO SECTION */}
        <section className="flex flex-col-reverse items-center justify-between gap-10 md:flex-row">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium ${glassPill}`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>{PROFILE.location}</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>

            <p
              className={`text-lg font-medium sm:text-xl ${
                isDark ? 'text-sky-300' : 'text-sky-600'
              }`}
            >
              {PROFILE.role}
            </p>

            <p
              className={`mx-auto max-w-xl text-base leading-relaxed md:mx-0 ${
                isDark ? 'text-zinc-300' : 'text-zinc-600'
              }`}
            >
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 md:justify-start">
              <a
                href="#contact"
                className="rounded-full bg-gradient-to-b from-sky-400 to-sky-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(14,165,233,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all duration-300 hover:scale-[1.03] hover:brightness-105 active:scale-95"
              >
                Get in touch
              </a>
              <button
                type="button"
                onClick={() => setShowResumeModal(true)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-[1.03] active:scale-95 ${glassPill}`}
              >
                View Resume ↗
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className={`rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-[1.03] active:scale-95 ${glassPill}`}
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className={`rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-[1.03] active:scale-95 ${glassPill}`}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Liquid Glass Portrait Frame */}
          <div className={`relative shrink-0 rounded-[2.25rem] p-2.5 ${glassCard}`}>
            <div className="relative aspect-[9/16] w-52 overflow-hidden rounded-[1.75rem] sm:w-60">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/25" />
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <RevealSection id="projects" className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">Featured Projects</h2>
            <p className={`text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              Selected software applications and open-source tools.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, idx) => (
              <div
                key={idx}
                className={`group flex flex-col justify-between rounded-3xl p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${glassCard}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold tracking-tight transition-colors group-hover:text-sky-400">
                      {project.title}
                    </h3>
                    <div
                      className={`flex gap-3 text-xs font-medium ${
                        isDark ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="transition hover:text-sky-400"
                      >
                        Code
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="transition hover:text-sky-400"
                      >
                        Live ↗
                      </a>
                    </div>
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      isDark ? 'text-zinc-300' : 'text-zinc-600'
                    }`}
                  >
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${glassPill}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* EXPERIENCE SECTION */}
        <RevealSection id="experience" className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">Experience</h2>
            <p className={`text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              Professional roles and hands-on engineering work.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {EXPERIENCE.map((item, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${glassCard}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold">{item.role}</h3>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-medium ${
                      isDark ? 'text-sky-300' : 'text-sky-600'
                    } ${glassPill}`}
                  >
                    {item.period}
                  </span>
                </div>
                <p
                  className={`mt-1 text-sm font-medium ${
                    isDark ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  {item.company}
                </p>
                <ul
                  className={`mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed ${
                    isDark ? 'text-zinc-300' : 'text-zinc-600'
                  }`}
                >
                  {item.highlights.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* RESUME SPOTLIGHT CARD */}
        <RevealSection id="resume">
          <div
            className={`flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center ${glassCard}`}
          >
            <div className="space-y-1.5">
              <span
                className={`text-xs font-semibold uppercase tracking-wider ${
                  isDark ? 'text-sky-300' : 'text-sky-600'
                }`}
              >
                Curriculum Vitae
              </span>
              <h2 className="text-2xl font-bold tracking-tight">View or Download My Resume</h2>
              <p className={`max-w-lg text-sm ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                Inspect a clean, formatted summary of my experience, education, and technical skills, or download a PDF copy.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowResumeModal(true)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-[1.03] active:scale-95 ${glassPill}`}
              >
                Preview CV ↗
              </button>
              <a
                href={PROFILE.resumeUrl}
                download="Jim_Lester_Blanco_Resume.pdf"
                className="rounded-full bg-gradient-to-b from-sky-400 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(14,165,233,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all duration-300 hover:scale-[1.03] active:scale-95"
              >
                Download PDF ↓
              </a>
            </div>
          </div>
        </RevealSection>

        {/* EDUCATION SECTION */}
        <RevealSection id="education" className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">Education</h2>
            <p className={`text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              Academic background and technical training.
            </p>
          </div>

          <div className="space-y-4">
            {EDUCATION.map((edu, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${glassCard}`}
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-semibold">{edu.degree}</h3>
                    <p
                      className={`text-sm font-medium ${
                        isDark ? 'text-sky-300' : 'text-sky-600'
                      }`}
                    >
                      {edu.institution} •{' '}
                      <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>
                        {edu.location}
                      </span>
                    </p>
                  </div>
                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${glassPill}`}
                  >
                    {edu.period}
                  </span>
                </div>
                {edu.details && (
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isDark ? 'text-zinc-300' : 'text-zinc-600'
                    }`}
                  >
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </RevealSection>

        {/* TECH STACK SECTION */}
        <RevealSection id="skills" className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">Tech Stack</h2>
            <p className={`text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
              Core technologies, frameworks, and tools I build with.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 ${glassPill}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </RevealSection>

        {/* CONTACT SECTION */}
        <RevealSection id="contact">
          <div className={`rounded-3xl p-8 sm:p-10 ${glassCard}`}>
            <div className="grid gap-10 md:grid-cols-5">
              <div className="space-y-4 md:col-span-2">
                <h2 className="text-2xl font-bold tracking-tight">Let’s connect</h2>
                <p
                  className={`text-sm leading-relaxed ${
                    isDark ? 'text-zinc-300' : 'text-zinc-600'
                  }`}
                >
                  Have a project, internship opportunity, or question? Send a message directly here.
                </p>

                <div className={`flex items-center justify-between gap-2 rounded-2xl p-3.5 ${glassPill}`}>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400">Email</p>
                    <p className="truncate text-xs font-medium">{PROFILE.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="shrink-0 rounded-full bg-sky-500/20 px-3 py-1.5 text-xs font-medium text-sky-400 transition hover:bg-sky-500/30"
                  >
                    {copiedEmail ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4 md:col-span-3">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className={`w-full rounded-2xl px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-sky-400/60 ${glassPill}`}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className={`w-full rounded-2xl px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-sky-400/60 ${glassPill}`}
                  />
                </div>

                <textarea
                  rows={4}
                  required
                  placeholder="Write your message..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className={`w-full resize-none rounded-2xl px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-sky-400/60 ${glassPill}`}
                />

                {contactStatus === 'success' && (
                  <p className="text-xs font-medium text-emerald-400">
                    ✓ Message sent! Thanks for reaching out.
                  </p>
                )}
                {contactStatus === 'error' && (
                  <p className="text-xs font-medium text-rose-400">
                    Something went wrong. You can also email me directly at {PROFILE.email}.
                  </p>
                )}

                <div className="flex items-center justify-between pt-1">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className={`text-xs underline underline-offset-4 ${
                      isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-zinc-500 hover:text-zinc-900'
                    }`}
                  >
                    Open mail app ↗
                  </a>

                  <button
                    type="submit"
                    disabled={contactStatus === 'sending'}
                    className="rounded-full bg-gradient-to-b from-sky-400 to-sky-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(14,165,233,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all duration-300 hover:scale-[1.03] active:scale-95 disabled:opacity-60"
                  >
                    {contactStatus === 'sending' ? 'Sending...' : 'Send Message →'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </RevealSection>
      </main>

      {/* --- FOOTER --- */}
      <footer
        className={`relative z-10 pb-10 text-center text-xs ${
          isDark ? 'text-zinc-500' : 'text-zinc-500'
        }`}
      >
        © 2026 {PROFILE.name}. Crafted with Next.js &amp; Tailwind CSS.
      </footer>

      {/* --- LIQUID GLASS RESUME MODAL --- */}
      {showResumeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md transition-opacity duration-300"
          onClick={() => setShowResumeModal(false)}
        >
          <div
            className={`relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl ${
              isDark
                ? 'border border-white/15 bg-zinc-900/80 text-zinc-100 backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.2)]'
                : 'border border-white bg-white/85 text-zinc-900 backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,1)]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div
              className={`flex items-center justify-between border-b px-6 py-4 ${
                isDark ? 'border-white/10' : 'border-black/5'
              }`}
            >
              <div>
                <h3 className="text-sm font-bold">Curriculum Vitae</h3>
                <p className={`text-xs ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                  {PROFILE.name} — {PROFILE.role}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  download="Jim_Lester_Blanco_Resume.pdf"
                  className="rounded-full bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-400"
                >
                  Download PDF ↓
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${glassPill}`}
                >
                  Print
                </button>
                <button
                  type="button"
                  onClick={() => setShowResumeModal(false)}
                  aria-label="Close resume"
                  className={`rounded-full px-2.5 py-1.5 text-xs transition ${glassPill}`}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Scrollable CV Content */}
            <div className="space-y-6 overflow-y-auto p-6 sm:p-8">
              <div
                className={`border-b pb-4 ${
                  isDark ? 'border-white/10' : 'border-black/5'
                }`}
              >
                <h2 className="text-2xl font-bold">{PROFILE.name}</h2>
                <p className={`text-sm font-medium ${isDark ? 'text-sky-300' : 'text-sky-600'}`}>
                  {PROFILE.role}
                </p>
                <p className={`mt-1 text-xs ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                  {PROFILE.location} • {PROFILE.email}
                </p>
                <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                  {PROFILE.bio}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                  Experience
                </h4>
                {EXPERIENCE.map((exp, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-sm font-semibold">
                      <span>{exp.role}</span>
                      <span className="text-xs font-normal text-zinc-400">{exp.period}</span>
                    </div>
                    <p className="text-xs font-medium text-sky-400">{exp.company}</p>
                    <ul
                      className={`list-disc space-y-1 pl-4 text-xs leading-relaxed ${
                        isDark ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {exp.highlights.map((h, j) => (
                        <li key={j}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                  Education
                </h4>
                {EDUCATION.map((edu, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm font-semibold">
                      <span>{edu.degree}</span>
                      <span className="text-xs font-normal text-zinc-400">{edu.period}</span>
                    </div>
                    <p className={`text-xs ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                      {edu.institution} — {edu.location}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {SKILLS.map((skill) => (
                    <span key={skill} className={`rounded-full px-3 py-1 text-xs ${glassPill}`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}