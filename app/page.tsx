"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowUpRight, Code, Database, Gamepad2, Globe, Server, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Macbook } from "./components/Macbook";
import { MagneticButton } from "./components/MagneticButton";
import { TextReveal } from "./components/TextReveal";
import { useRef } from "react";

// --- Navigation Component ---
const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 glass-nav"
    >
      <div className="text-xl font-serif font-bold tracking-tighter text-white">YN.</div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400 font-mono">
        <Link href="#work" className="hover:text-white transition-colors">PROJECTS</Link>
        <Link href="#process" className="hover:text-white transition-colors">SKILLS</Link>
        <Link href="#about" className="hover:text-white transition-colors">ABOUT</Link>
      </div>
      <Link
        href="mailto:ynigam2004@gmail.com"
        className="px-6 py-2 text-sm font-medium tracking-wide text-white bg-accent-orange rounded-full hover:bg-orange-600 transition-colors font-mono"
      >
        CONTACT ME
      </Link>
    </motion.nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const macbookY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const macbookOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0]);

  return (
    <section ref={containerRef} className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-32 text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/studio_dark.png"
          alt="Studio Background"
          fill
          className="object-cover opacity-60 mix-blend-overlay"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vh] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent-orange/10 via-transparent to-transparent blur-[80px] pointer-events-none" />

      <div className="z-10 mb-8 relative px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-accent-orange font-mono text-xs md:text-sm tracking-[0.3em] uppercase mb-6"
        >
          Software Development Engineer
        </motion.p>
        <TextReveal className="text-7xl md:text-[8rem] font-serif font-medium tracking-[-0.03em] leading-[0.9] text-white max-w-7xl mx-auto justify-center">
          Yash Nigam
        </TextReveal>
      </div>

      <motion.div
        style={{ y: macbookY, opacity: macbookOpacity }}
        className="z-10 w-full mb-12 max-w-5xl mx-auto"
      >
        <Macbook />
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="z-10 mt-6 flex flex-col md:flex-row gap-6 items-center"
      >
        <MagneticButton>
          <button className="px-10 py-4 text-base font-mono text-white bg-accent-orange rounded-full hover:bg-orange-600 transition-all duration-300">
            VIEW PROJECTS
          </button>
        </MagneticButton>
      </motion.div>
    </section>
  );
};

const Process = () => {
  // Renamed to "Technical Architecture" for SDE context
  const steps = [
    { num: "01", title: "Architecture", desc: "Designing scalable, event-driven systems using Object-Oriented principles and modern patterns." },
    { num: "02", title: "Full Stack", desc: "Building robust backends with ASP.NET Core/Next.js and type-safe frontends with TypeScript." },
    { num: "03", title: "Optimization", desc: "Profiling and refactoring for maximum performance, checking algorithmic efficiency and memory." },
    { num: "04", title: "Deployment", desc: "Containerizing with Docker and managing CI/CD pipelines for reliable cloud delivery." },
  ]

  return (
    <section id="process" className="py-32 px-6 md:px-12 max-w-7xl mx-auto z-10 relative border-t border-white/10">
      <div className="mb-24">
        <h2 className="text-xs font-mono font-bold text-accent-orange uppercase tracking-widest mb-4">Methodology</h2>
        <h3 className="text-5xl md:text-7xl font-serif text-white">Engineering <span className="italic text-neutral-500">Approach</span></h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group"
          >
            <div className="text-6xl font-serif text-white/10 mb-6 group-hover:text-accent-orange transition-colors duration-500">{step.num}</div>
            <h4 className="text-2xl font-serif text-white mb-4">{step.title}</h4>
            <p className="text-neutral-500 text-sm font-mono leading-relaxed max-w-xs">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

const Expertise = () => {
  const services = [
    { icon: Globe, title: "Full Stack Web", description: "Next.js, React, TypeScript, and modern frontend ecosystems." },
    { icon: Server, title: "Backend Systems", description: "ASP.NET Core, RESTful APIs, PostgreSQL, and Microservices." },
    { icon: Gamepad2, title: "Game Engineering", description: "Unity 3D, C# Scripting, Physics Simulations, and HLSL Shaders." },
    { icon: Database, title: "Cloud & DevOps", description: "Docker, Azure, AWS, and CI/CD pipeline management." },
  ];

  return (
    <section id="services" className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto z-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="aspect-square flex flex-col justify-between p-6 border border-white/5 bg-neutral-900/50 hover:bg-white/5 transition-colors group"
          >
            <s.icon size={28} className="text-neutral-500 group-hover:text-accent-orange transition-colors" />
            <div>
              <h3 className="text-xl font-serif text-white mb-2">{s.title}</h3>
              <p className="text-neutral-500 text-xs font-mono leading-relaxed">{s.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

interface WorkItemProps {
  className?: string;
  height?: string;
  title: string;
  category: string;
  imageSrc?: string;
  gradient?: string;
  index?: number;
  link?: string;
}

const WorkItem = ({ className, height, title, category, imageSrc, gradient, index = 0, link }: WorkItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      className={`relative group overflow-hidden bg-neutral-900 ${className} ${height || "h-[36rem]"}`}
    >
      <div className="absolute inset-0 z-10 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      <div className={`absolute inset-0 bg-neutral-900 ${gradient ? gradient : ''}`}>
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-black opacity-80" />
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 p-8 z-20 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/40 to-transparent h-1/2">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <p className="text-accent-orange text-xs font-mono tracking-widest uppercase mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{category}</p>
          <h4 className="text-3xl md:text-4xl font-serif italic text-white mb-2">{title}</h4>
        </div>
      </div>
      {link && (
        <Link href={link} target="_blank" className="absolute inset-0 z-30">
          <span className="sr-only">View {title}</span>
        </Link>
      )}
    </motion.div>
  );
};

const WorkGrid = () => {
  const projects = [
    {
      title: "F1-Pitwall",
      category: "Data Visualization / Performance",
      className: "md:col-span-2",
      height: "h-[40rem]",
      imageSrc: "/assets/f1_dashboard.png",
      link: "https://f1-oracle123.vercel.app/"
    },
    {
      title: "NeonMarket",
      category: "Digital Marketplace Platform",
      className: "md:col-span-1",
      height: "h-[40rem]",
      imageSrc: "/assets/neon_market.png",
      link: "https://neon-market-two.vercel.app/"
    },
    {
      title: "RoamFast",
      category: "Luxury Hotel Booking",
      className: "md:col-span-1",
      height: "h-[32rem]",
      imageSrc: "/assets/roamfast.png",
      link: "https://roam-fast-web-5s88.vercel.app/"
    },
    {
      title: "Unity Asset Tools",
      category: "C# / HLSL Development",
      className: "md:col-span-2",
      height: "h-[32rem]",
      imageSrc: "/assets/concrete_dark.png"
    }
  ];

  return (
    <section id="work" className="relative py-32 px-6 md:px-12 bg-noir-dark z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6"
        >
          <div>
            <h2 className="text-xs font-mono font-bold text-accent-orange uppercase tracking-widest mb-4">Selected Work</h2>
            <h3 className="text-5xl md:text-7xl font-serif text-white">Engineered <span className="italic text-neutral-500">Solutions</span></h3>
          </div>
          <Link href="https://github.com/Yash123-dotcom" className="flex items-center gap-2 text-white hover:text-accent-orange transition-colors font-mono text-sm border-b border-white/20 pb-1 hover:border-accent-orange">
            VIEW GITHUB
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {projects.map((project, index) => (
            <WorkItem key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 px-6 md:px-12 max-w-7xl mx-auto z-10 relative flex flex-col md:flex-row items-center gap-16 border-t border-white/10">
      <div className="flex-1">
        <h2 className="text-xs font-mono font-bold text-accent-orange uppercase tracking-widest mb-6">About the Engineer</h2>
        <h3 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-tight">Yash <span className="italic text-neutral-500">Nigam.</span></h3>
        <p className="text-neutral-400 text-lg font-sans leading-relaxed mb-8">
          I am a Software Engineer and Dual Degree (B.Tech/M.Tech) student with deep expertise in Full Stack Development and System Architecture.
          <br /><br />
          Based in Ghaziabad, India, I specialize in building scalable web applications using Next.js, React, and ASP.NET Core. My work spans from high-performance game engines (Unity/C#) to robust e-commerce architectures. I am passionate about solving complex engineering problems through clean code, algorithmic efficiency, and modern web technologies.
        </p>
        <div className="flex gap-8">
          <div className="flex flex-col">
            <span className="text-3xl font-serif text-white">B.Tech</span>
            <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest"> & M.Tech Dual</span>
          </div>
          <div className="flex flex-col">
            <span className="text-3xl font-serif text-white">2027</span>
            <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Graduation</span>
          </div>
        </div>
      </div>
      <div className="flex-1 relative aspect-[4/5] w-full max-w-md">
        <Image
          src="/assets/studio_dark.png"
          alt="Yash Nigam"
          fill
          className="object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute -bottom-6 -right-6 w-full h-full border border-white/10 -z-10" />
      </div>
    </section>
  )
}

const Footer = () => {
  return (
    <footer className="relative py-12 px-6 md:px-12 border-t border-white/10 z-10 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-serif font-bold tracking-tighter text-white">YN.</div>
        <p className="text-neutral-600 text-xs font-mono">© 2026 YASH NIGAM. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-6">
          <Link href="https://www.linkedin.com/in/yash-nigam-585ab7253/" className="text-neutral-500 hover:text-white text-xs font-mono transition-colors">LINKEDIN</Link>
          <Link href="https://github.com/Yash123-dotcom" className="text-neutral-500 hover:text-white text-xs font-mono transition-colors">GITHUB</Link>
          <Link href="mailto:ynigam2004@gmail.com" className="text-neutral-500 hover:text-white text-xs font-mono transition-colors">ynigam2004@gmail.com</Link>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen bg-noir-black text-white selection:bg-accent-orange selection:text-white relative font-sans">
      <div className="bg-grain" />
      <Navbar />
      <Hero />
      <Process />
      <WorkGrid />
      <Expertise />
      <About />
      <Footer />
    </main>
  );
}
