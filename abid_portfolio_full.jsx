import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ArrowRight,
  Sparkles,
  Cpu,
  Smartphone,
  Send,
} from "lucide-react";

const PROFILE = {
  name: "Abid",
  roles: ["Gamer", "Video Editor", "Creator", "Strategist"],
  tagline: "I am a professional strategist dedicated to helping individuals and teams elevate their life performance. Through actionable insights, thoughtful planning, and creative problem-solving, I guide people to unlock their full potential and achieve tangible success in their personal and professional endeavors.",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=800&auto=format&fit=crop",
  socials: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
    email: "mailto:you@example.com",
  },
};

const PROJECTS = [
  {
    title: "Gaming Highlights Reel",
    description: "A curated showcase of epic gaming moments with cinematic edits.",
    img: "https://images.unsplash.com/photo-1516116216624-53e697fedbe0?q=80&w=1400&auto=format&fit=crop",
    tags: ["Video Editing", "Gaming", "Cinematic"],
    live: "#",
    repo: "#",
  },
  {
    title: "Strategy Planner App",
    description: "An interactive web tool to help strategists plan and track personal and team goals.",
    img: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1400&auto=format&fit=crop",
    tags: ["React", "Planning", "UI"],
    live: "#",
    repo: "#",
  },
  {
    title: "Content Creator Toolkit",
    description: "A set of productivity and editing tools optimized for creators.",
    img: "https://images.unsplash.com/photo-1532153354454-751d4c42a3c9?q=80&w=1400&auto=format&fit=crop",
    tags: ["Tools", "Creator", "Efficiency"],
    live: "#",
    repo: "#",
  },
];

const SKILLS = [
  { name: "Strategy Planning", icon: <Cpu className="w-5 h-5" />, level: 95 },
  { name: "Video Editing", icon: <Smartphone className="w-5 h-5" />, level: 90 },
  { name: "Gaming Analysis", icon: <Cpu className="w-5 h-5" />, level: 85 },
  { name: "Content Creation", icon: <Smartphone className="w-5 h-5" />, level: 92 },
];

const useTyping = (words, speed = 100, pause = 1200) => {
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState(0);
  const [forward, setForward] = useState(true);

  useEffect(() => {
    const current = words[index % words.length];
    let timer;
    if (forward) {
      if (sub < current.length) timer = setTimeout(() => setSub(s => s + 1), speed);
      else timer = setTimeout(() => setForward(false), pause);
    } else {
      if (sub > 0) timer = setTimeout(() => setSub(s => s - 1), speed / 2);
      else {
        setForward(true);
        setIndex(i => (i + 1) % words.length);
      }
    }
    return () => clearTimeout(timer);
  }, [words, index, sub, forward, speed, pause]);

  return words[index % words.length].slice(0, sub);
};

const cn = (...classes) => classes.filter(Boolean).join(" ");

function Navbar() {
  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const handleClick = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="fixed top-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
          <a href="#home" className="flex items-center gap-2" onClick={e => handleClick(e, "#home")}>
            <Sparkles className="h-5 w-5 text-indigo-400" />
            <span className="font-semibold tracking-wide">{PROFILE.name}</span>
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={e => handleClick(e, l.href)} className="text-sm text-gray-300 transition hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const typed = useTyping(PROFILE.roles, 90, 1200);
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900 via-fuchsia-900 to-cyan-900 opacity-40 animate-[pulse_20s_infinite]" />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-32 text-center md:pt-40">
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }} className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Hi, I’m {PROFILE.name} — <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">{typed || PROFILE.roles[0]}</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="mx-auto mt-4 max-w-2xl text-gray-300">
          {PROFILE.tagline}
        </motion.p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative mx-auto max-w-sm">
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-3 shadow-xl backdrop-blur">
              <div className="overflow-hidden rounded-2xl">
                <img src={PROFILE.avatar} alt="Profile" className="h-[380px] w-full object-cover" />
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">About Me</h2>
            <p className="mt-4 text-gray-300">
              I am a professional strategist, passionate gamer, and content creator. My mission is to guide individuals and teams to achieve their highest potential, combining creativity, analytical thinking, and actionable strategies to transform goals into reality.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Skills</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {SKILLS.map((skill, i) => (
            <motion.div key={skill.name} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04, duration: 0.45 }} className="group relative rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div className="flex items-center gap-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/10">{skill.icon}</div>
                <div className="text-base font-semibold">{skill.name}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur">
      <div className="aspect-[16/10] overflow-hidden">
        <img src={p.img} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-gray-950/80 to-transparent">
        <h3 className="text-lg font-semibold text-white">{p.title}</h3>
        <p className="mt-1 text-sm text-gray-300">{p.description}</p>
      </div>
    </motion.div>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Projects</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map(p => <ProjectCard key={p.title} p={p} />)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState(null);
  const onSubmit = e => { e.preventDefault(); setStatus("Thanks! I’ll get back to you soon."); formRef.current.reset(); };
  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Contact</h2>
        </div>
        <form ref={formRef} onSubmit={onSubmit} className="md:col-span-3 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <input name="name" required placeholder="Your Name" className="w-full mb-3 rounded-xl p-3 bg-gray-950/60 border border-white/10 text-gray-100" />
          <input name="email" type="email" required placeholder="Your Email" className="w-full mb-3 rounded-xl p-3 bg-gray-950/60 border border-white/10 text-gray-100" />
          <textarea name="message" rows={5} required placeholder="Message" className="w-full mb-3 rounded-xl p-3 bg-gray-950/60 border border-white/10 text-gray-100" />
          <button type="submit" className="rounded-2xl bg-indigo-600/30 px-6 py-3 text-white font-medium">Send Message</button>
          {status && <p className="mt-2 text-green-400">{status}</p>}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10 text-center text-gray-400">
      © {new Date().getFullYear()} Abid. All rights reserved.
    </footer>
  );
}

export default function AbidPortfolio() {
  useEffect(() => { document.documentElement.style.scrollBehavior = "smooth"; }, []);
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
