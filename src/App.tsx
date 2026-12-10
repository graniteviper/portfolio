import React, { useState, useEffect, useRef } from "react";

interface CommandOutput {
  command: string;
  output: string | React.ReactNode;
}

const portfolioData = {
  name: "Tanishq Sharma",
  age: 19,
  title: "Full-Stack Developer & Systems Engineer",
  location: "Chandigarh / Remote",
  bio: "Crafting performant, scalable systems and intelligent web apps. Bridging high-performance Rust backends with sleek, modern frontends.",
  email: "t1403anishq@gmail.com",
  github: "https://github.com/graniteviper",
  linkedin: "https://linkedin.com/in/tanishq-sharma-...",
  twitter: "https://x.com/tanishqs1403",
  skills: [
    { name: "TypeScript", level: 95, category: "Languages" },
    { name: "Rust", level: 90, category: "Languages" },
    { name: "Python", level: 85, category: "Languages" },
    { name: "Node.js / Express", level: 92, category: "Backend" },
    { name: "Next.js / React", level: 90, category: "Frontend" },
    { name: "Actix / Rocket (Rust)", level: 88, category: "Backend" },
    { name: "PostgreSQL & Redis", level: 90, category: "Databases" },
    { name: "Docker & Kubernetes", level: 88, category: "Cloud/DevOps" },
    { name: "Distributed Systems", level: 85, category: "Architecture" },
    { name: "Advanced DSA & CP", level: 90, category: "Computer Science" }
  ],
  projects: [
    {
      id: "project-001",
      title: "Decentralised Uptime Monitor",
      tagline: "High-performance decentralized uptime verification and alert system",
      description: "Decentralized uptime verification system built for speed and reliability. Features microservices architecture deployed on a Kubernetes cluster with real-time health checks.",
      stack: ["Bun", "React JS", "Express JS", "Kubernetes", "Redis"],
      link: "https://uptimemonitor.tandev-prod.fun/",
      github: "https://github.com/graniteviper",
      featured: true
    },
    {
      id: "project-002",
      title: "X-Post AI",
      tagline: "AI-powered social media post generator and optimizer",
      description: "Create customized posts for X with AI tone adjustment, multi-variate drafts, and Google OAuth integration for instant publishing.",
      stack: ["Next.js", "PostgreSQL", "Node.js", "Gemini API", "TailwindCSS"],
      link: "https://x-post-delta.vercel.app/",
      github: "https://github.com/graniteviper",
      featured: true
    },
    {
      id: "project-003",
      title: "Adobe Hackathon - PDF Intelligence Pipeline",
      tagline: "ML pipeline for semantic extraction across clusters of complex PDFs",
      description: "Advanced document processing pipeline utilizing pyMuPDF and custom ML models for understanding and querying unstructured document clusters. Fully containerized.",
      stack: ["Python", "pyMuPDF", "Docker", "Machine Learning"],
      link: "https://github.com/graniteviper/animated-octo-potato",
      github: "https://github.com/graniteviper/animated-octo-potato",
      featured: true
    },
    {
      id: "project-004",
      title: "Rust High-Performance Todo Backend",
      tagline: "Lightning-fast concurrent task management API",
      description: "Memory-safe, high-concurrency backend built in Rust using Rocket and tokio-postgres for optimal throughput and zero garbage collection pauses.",
      stack: ["Rust", "Rocket", "PostgreSQL", "Tokio"],
      link: "https://github.com/graniteviper/laughing-octo-engine",
      github: "https://github.com/graniteviper/laughing-octo-engine",
      featured: true
    }
  ],
  education: [
    {
      degree: "B.E. Electronics and Communication Engineering",
      institution: "Punjab Engineering College",
      period: "2023 - 2027",
      details: "Focusing on embedded systems, algorithms, and systems engineering."
    }
  ],
  certifications: [
    "Fundamentals of Network Engineering (Udemy)",
    "Fundamentals of Operating Systems (Udemy)"
  ]
};

const asciiBanner = `
    ████████╗ █████╗ ███╗   ██╗██╗███████╗██╗  ██╗ ██████╗ 
    ╚══██╔══╝██╔══██╗████╗  ██║██║██╔════╝██║  ██║██╔═══██╗
       ██║   ███████║██╔██╗ ██║██║███████╗███████║██║   ██║
       ██║   ██╔══██║██║╚██╗██║██║╚════██║██╔══██║██║   ██║
       ██║   ██║  ██║██║ ╚████║██║███████║██║  ██║╚██████╔╝
       ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝ 
    `;

export default function ModernPortfolio() {
  const [mode, setMode] = useState<"modern" | "terminal">("modern");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  // Terminal state
  const [history, setHistory] = useState<CommandOutput[]>([]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [showCursor, setShowCursor] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const terminalCommands: { [key: string]: () => string | React.ReactNode } = {
    help: () => (
      <div className="text-red-400 space-y-1">
        <p className="text-red-500 font-bold">AVAILABLE COMMANDS:</p>
        <p>  <span className="text-white font-semibold">about</span>      - Display professional profile</p>
        <p>  <span className="text-white font-semibold">skills</span>     - List technical skill matrix</p>
        <p>  <span className="text-white font-semibold">projects</span>   - Browse featured repositories</p>
        <p>  <span className="text-white font-semibold">education</span>  - Academic credentials & background</p>
        <p>  <span className="text-white font-semibold">contact</span>    - Communication protocols & email</p>
        <p>  <span className="text-white font-semibold">gui</span>        - Switch to Modern Fashionable UI</p>
        <p>  <span className="text-white font-semibold">clear</span>      - Clear terminal buffer</p>
        <p>  <span className="text-white font-semibold">neofetch</span>   - System specifications</p>
        <p>  <span className="text-white font-semibold">whoami</span>     - Current user info</p>
        <p>  <span className="text-white font-semibold">sudo</span>       - Elevate privileges</p>
      </div>
    ),
    about: () => (
      <div className="text-gray-300 space-y-2">
        <p className="text-red-500 font-bold">[PROFILE INITIALIZED]</p>
        <p><strong className="text-white">Name:</strong> {portfolioData.name} ({portfolioData.age})</p>
        <p><strong className="text-white">Role:</strong> {portfolioData.title}</p>
        <p className="mt-2">{portfolioData.bio}</p>
        <p className="text-xs text-gray-500 mt-2">Interests: Rust, Distributed Systems, AI pipelines, Competitive Programming.</p>
      </div>
    ),
    skills: () => (
      <div className="text-gray-300 space-y-2">
        <p className="text-red-500 font-bold">[SKILL MATRIX 0xC0FFEE]</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
          {portfolioData.skills.map((s, i) => (
            <div key={i} className="flex justify-between border-b border-red-900/40 pb-1">
              <span className="text-white">{s.name}</span>
              <span className="text-red-400 font-mono">{s.level}%</span>
            </div>
          ))}
        </div>
      </div>
    ),
    projects: () => (
      <div className="text-gray-300 space-y-4">
        <p className="text-red-500 font-bold">[PROJECT REPOSITORIES]</p>
        {portfolioData.projects.map((p, i) => (
          <div key={i} className="border border-red-900/50 p-3 rounded bg-red-950/10">
            <p className="text-white font-bold flex items-center gap-2">
              <span className="text-red-500">▶</span> {p.title}
            </p>
            <p className="text-sm text-gray-400 mt-1">{p.description}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {p.stack.map((st, idx) => (
                <span key={idx} className="text-xs px-2 py-0.5 bg-red-950 text-red-300 rounded border border-red-800/50">{st}</span>
              ))}
            </div>
            <div className="mt-2 flex gap-4 text-xs">
              <a href={p.link} target="_blank" rel="noreferrer" className="text-red-400 hover:underline flex items-center gap-1">
                [Live Demo ↗]
              </a>
            </div>
          </div>
        ))}
      </div>
    ),
    education: () => (
      <div className="text-gray-300 space-y-2">
        <p className="text-red-500 font-bold">[ACADEMIC RECORDS]</p>
        {portfolioData.education.map((e, i) => (
          <div key={i}>
            <p className="text-white font-semibold">{e.degree}</p>
            <p className="text-red-400 text-sm">{e.institution} ({e.period})</p>
            <p className="text-sm text-gray-400">{e.details}</p>
          </div>
        ))}
      </div>
    ),
    contact: () => (
      <div className="text-gray-300 space-y-2">
        <p className="text-red-500 font-bold">[COMMUNICATION CHANNELS]</p>
        <p><strong className="text-white">Email:</strong> <a href={`mailto:${portfolioData.email}`} className="text-red-400 underline">{portfolioData.email}</a></p>
        <p><strong className="text-white">GitHub:</strong> <a href={portfolioData.github} target="_blank" rel="noreferrer" className="text-red-400 underline">graniteviper</a></p>
        <p><strong className="text-white">X (Twitter):</strong> <a href={portfolioData.twitter} target="_blank" rel="noreferrer" className="text-red-400 underline">@tanishqs1403</a></p>
      </div>
    ),
    gui: () => {
      setMode("modern");
      return "Switching to Modern Fashionable GUI mode...";
    },
    whoami: () => <span className="text-red-400">root@tanishq-terminal:~# access level: ADMINISTRATOR</span>,
    neofetch: () => (
      <div className="text-gray-300 text-sm font-mono whitespace-pre">
{`       ██████╗     root@tanishq-portfolio
     ██╔═══██╗    -----------------------
     ██║   ██║    OS: Arch Linux x86_64
     ██║   ██║    Host: Portfolio Terminal v2.5
     ╚██████╔╝    Kernel: Linux 6.8.0-custom
      ╚═════╝     Uptime: 19 years, 24/7 online
                  Shell: zsh 5.9
                  Theme: Crimson Cyberpunk`}
      </div>
    ),
    sudo: () => <span className="text-yellow-400">[sudo] password for root: ACCESS GRANTED. Welcome, Commander.</span>,
    clear: () => "CLEAR",
  };

  useEffect(() => {
    if (mode === "terminal") {
      setHistory([
        {
          command: "",
          output: (
            <div className="text-red-500 whitespace-pre text-xs leading-none font-mono">
              {asciiBanner}
            </div>
          )
        },
        {
          command: "",
          output: (
            <div className="text-gray-300 text-sm space-y-1">
              <p className="text-red-400 font-bold">WELCOME TO TERMINAL PORTFOLIO v2.5</p>
              <p>Type <span className="text-white font-mono bg-red-950 px-1 py-0.5 rounded">help</span> to view available commands or type <span className="text-white font-mono bg-red-950 px-1 py-0.5 rounded">gui</span> for the modern fashionable interface.</p>
            </div>
          )
        }
      ]);
    }
  }, [mode]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor(v => !v), 530);
    return () => clearInterval(interval);
  }, []);

  const handleTerminalCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    setCommandHistory(prev => [...prev, cmd]);
    setHistoryIndex(-1);

    if (trimmed === "clear") {
      setHistory([]);
      return;
    }

    if (terminalCommands[trimmed]) {
      const res = terminalCommands[trimmed]();
      if (res !== "CLEAR") {
        setHistory(prev => [...prev, { command: cmd, output: res }]);
      }
    } else {
      setHistory(prev => [
        ...prev,
        {
          command: cmd,
          output: <span className="text-red-400">zsh: command not found: {cmd}. Type 'help' for available commands.</span>
        }
      ]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleTerminalCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIdx);
        setInput(commandHistory[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIdx = historyIndex + 1;
        if (nextIdx >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput("");
        } else {
          setHistoryIndex(nextIdx);
          setInput(commandHistory[nextIdx]);
        }
      }
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const categories = ["All", "Languages", "Backend", "Frontend", "Databases", "Cloud/DevOps", "Architecture", "Computer Science"];
  const filteredSkills = activeFilter === "All" 
    ? portfolioData.skills 
    : portfolioData.skills.filter(s => s.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#070709] text-gray-100 font-sans selection:bg-red-600 selection:text-white relative overflow-x-hidden">
      
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-rose-900/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[400px] h-[400px] bg-red-950/20 rounded-full blur-[140px] pointer-events-none" />

      {/* TOP FLOATING MODE SWITCHER BAR */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-neutral-900/85 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-full shadow-2xl">
        <span className="text-xs text-neutral-400 font-mono hidden sm:inline">UI Mode:</span>
        <button
          onClick={() => setMode("modern")}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
            mode === "modern" 
              ? "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-600/30" 
              : "text-neutral-400 hover:text-white"
          }`}
        >
          ✨ Modern
        </button>
        <button
          onClick={() => setMode("terminal")}
          className={`px-3 py-1 rounded-full text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
            mode === "terminal" 
              ? "bg-red-600 text-white shadow-lg shadow-red-600/30" 
              : "text-neutral-400 hover:text-white"
          }`}
        >
          💻 Terminal
        </button>
      </div>

      {mode === "terminal" ? (
        /* TERMINAL VIEW */
        <div 
          className="min-h-screen bg-black p-4 md:p-8 font-mono text-sm cursor-text selection:bg-red-900 selection:text-white"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="max-w-4xl mx-auto space-y-4 pb-20">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs text-neutral-500">tanishq@portfolio:~ (zsh)</span>
              </div>
              <button 
                onClick={() => setMode("modern")}
                className="text-xs px-2.5 py-1 bg-red-950 hover:bg-red-900 text-red-300 rounded border border-red-800 transition"
              >
                Switch to Modern GUI →
              </button>
            </div>

            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                {item.command && (
                  <div className="flex items-center gap-2 text-neutral-400">
                    <span className="text-red-500">➜</span>
                    <span className="text-cyan-400">~</span>
                    <span className="text-white">{item.command}</span>
                  </div>
                )}
                <div>{item.output}</div>
              </div>
            ))}

            <div className="flex items-center gap-2 pt-2">
              <span className="text-red-500">➜</span>
              <span className="text-cyan-400">~</span>
              <div className="relative flex-1 flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="bg-transparent outline-none w-full text-white caret-transparent font-mono"
                  autoFocus
                  spellCheck={false}
                />
                <span
                  className="absolute bg-red-500 w-2.5 h-4 inline-block"
                  style={{
                    left: `${input.length * 8.5}px`,
                    opacity: showCursor ? 1 : 0
                  }}
                />
              </div>
            </div>
            <div ref={terminalEndRef} />
          </div>
        </div>
      ) : (
        /* MODERN FASHIONABLE GUI VIEW */
        <div className="relative z-10">
          
          {/* NAVIGATION */}
          <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#070709]/80 border-b border-neutral-800/80">
            <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
              <a href="#" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-800 flex items-center justify-center text-white font-bold shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform">
                  TS
                </div>
                <div>
                  <span className="font-bold text-lg tracking-tight text-white block leading-none">Tanishq Sharma</span>
                  <span className="text-xs text-red-500 font-mono mt-1 block">Full-Stack & Systems</span>
                </div>
              </a>

              <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-300">
                <a href="#about" className="hover:text-red-500 transition-colors">About</a>
                <a href="#skills" className="hover:text-red-500 transition-colors">Skills</a>
                <a href="#projects" className="hover:text-red-500 transition-colors">Projects</a>
                <a href="#experience" className="hover:text-red-500 transition-colors">Experience</a>
                <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
              </nav>

              <div className="hidden md:flex items-center gap-4">
                <a 
                  href={portfolioData.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-red-600/50 hover:text-red-400 text-neutral-400 transition"
                  title="GitHub Profile"
                >
                  🐙
                </a>
                <a 
                  href="#contact"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-medium text-sm shadow-lg shadow-red-600/20 hover:shadow-red-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
                >
                  ✨ Let's Talk
                </a>
              </div>

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300"
              >
                {mobileMenuOpen ? "✕" : "☰"}
              </button>
            </div>

            {/* Mobile Nav Dropdown */}
            {mobileMenuOpen && (
              <div className="md:hidden bg-neutral-950 border-b border-neutral-800 px-6 py-6 space-y-4">
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block text-lg font-medium text-neutral-200 hover:text-red-500">About</a>
                <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="block text-lg font-medium text-neutral-200 hover:text-red-500">Skills</a>
                <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="block text-lg font-medium text-neutral-200 hover:text-red-500">Projects</a>
                <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="block text-lg font-medium text-neutral-200 hover:text-red-500">Experience</a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-lg font-medium text-neutral-200 hover:text-red-500">Contact</a>
                <div className="pt-4 border-t border-neutral-800 flex gap-4">
                  <a href={portfolioData.github} target="_blank" rel="noreferrer" className="p-3 bg-neutral-900 rounded-xl text-neutral-300">🐙 GitHub</a>
                  <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="flex-1 py-3 bg-red-600 text-white rounded-xl text-center font-medium">Let's Talk</a>
                </div>
              </div>
            )}
          </header>

          {/* HERO SECTION */}
          <section className="relative pt-24 pb-20 md:pt-36 md:pb-32 px-6 max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-8">
                
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/50 border border-red-800/40 text-red-400 text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  Available for select opportunities & projects
                </div>

                <div className="space-y-4">
                  <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
                    Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-orange-500">high-performance</span> systems & apps.
                  </h1>
                  <p className="text-lg sm:text-xl text-neutral-400 max-w-2xl leading-relaxed font-normal">
                    Hi, I'm <strong className="text-white font-semibold">Tanishq Sharma</strong>. A 19-year-old Full-Stack Developer & Systems Engineer passionate about Rust, distributed architectures, and elite developer tools.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a 
                    href="#projects"
                    className="px-8 py-4 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-semibold shadow-xl shadow-red-600/25 hover:shadow-red-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3"
                  >
                    Explore Projects →
                  </a>
                  <button 
                    onClick={() => setMode("terminal")}
                    className="px-8 py-4 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-red-600/50 text-neutral-200 font-semibold transition-all flex items-center gap-3 group"
                  >
                    💻 Launch Terminal
                  </button>
                </div>

                <div className="pt-8 border-t border-neutral-800/80 grid grid-cols-3 gap-6 max-w-md">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">19</div>
                    <div className="text-xs text-neutral-400 mt-1">Years Old</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-red-500 font-mono">4+</div>
                    <div className="text-xs text-neutral-400 mt-1">Core Projects</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">PEC</div>
                    <div className="text-xs text-neutral-400 mt-1">B.E. ECE '27</div>
                  </div>
                </div>

              </div>

              {/* HERO VISUAL CARD */}
              <div className="lg:col-span-5">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-rose-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-1000"></div>
                  
                  <div className="relative bg-neutral-900/90 backdrop-blur-xl border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-orange-500 flex items-center justify-center text-white font-bold text-xl shadow-md">
                          TS
                        </div>
                        <div>
                          <div className="font-bold text-white">Tanishq Sharma</div>
                          <div className="text-xs text-red-400 font-mono">@graniteviper</div>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-xs font-mono">
                        ● Online
                      </span>
                    </div>

                    <div className="space-y-3 font-mono text-xs text-neutral-300">
                      <div className="flex justify-between py-1 border-b border-neutral-800/60">
                        <span className="text-neutral-500">LOCATION</span>
                        <span className="text-white">Chandigarh, India</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-neutral-800/60">
                        <span className="text-neutral-500">PRIMARY TECH</span>
                        <span className="text-red-400">Rust, TS, Next.js, K8s</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-neutral-800/60">
                        <span className="text-neutral-500">FOCUS</span>
                        <span className="text-white">Distributed Systems & AI</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-neutral-500">STATUS</span>
                        <span className="text-emerald-400">Building & Learning</span>
                      </div>
                    </div>

                    <div className="pt-2 flex gap-3">
                      <a 
                        href={`mailto:${portfolioData.email}`} 
                        className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition"
                      >
                        ✉️ Email Me
                      </a>
                      <a 
                        href={portfolioData.github} 
                        target="_blank" 
                        rel="noreferrer"
                        className="py-3 px-4 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center transition"
                      >
                        🐙
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* ABOUT SECTION */}
          <section id="about" className="py-24 border-t border-neutral-900 bg-neutral-950/50">
            <div className="max-w-6xl mx-auto px-6">
              <div className="max-w-3xl mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-mono mb-4">
                  👤 Background
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Driven by curiosity, engineered for scale.
                </h2>
                <p className="text-neutral-400 mt-4 text-lg">
                  I'm pursuing my B.E. in Electronics and Communication Engineering at Punjab Engineering College (2023-2027). Beyond coursework, I spend my time deep-diving into systems engineering, backend architectures, and modern web frameworks.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-neutral-900/60 border border-neutral-800/80 rounded-3xl p-8 space-y-4 hover:border-red-600/40 transition">
                  <div className="w-12 h-12 rounded-2xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 text-xl font-bold">
                    ⚙️
                  </div>
                  <h3 className="text-xl font-bold text-white">Systems & Backend</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    Building robust microservices and distributed APIs using Rust (Actix, Rocket) and Node.js with PostgreSQL & Redis caching layers.
                  </p>
                </div>

                <div className="bg-neutral-900/60 border border-neutral-800/80 rounded-3xl p-8 space-y-4 hover:border-red-600/40 transition">
                  <div className="w-12 h-12 rounded-2xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 text-xl font-bold">
                    🌐
                  </div>
                  <h3 className="text-xl font-bold text-white">Full-Stack & Cloud</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    Developing lightning-fast web applications with Next.js & TypeScript, containerized with Docker and deployed on Kubernetes clusters.
                  </p>
                </div>

                <div className="bg-neutral-900/60 border border-neutral-800/80 rounded-3xl p-8 space-y-4 hover:border-red-600/40 transition">
                  <div className="w-12 h-12 rounded-2xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 text-xl font-bold">
                    🧠
                  </div>
                  <h3 className="text-xl font-bold text-white">Algorithms & AI</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    Tackling advanced DSA and competitive programming problems, alongside experimenting with ML pipelines for document intelligence.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SKILLS MATRIX SECTION */}
          <section id="skills" className="py-24 border-t border-neutral-900">
            <div className="max-w-6xl mx-auto px-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-mono mb-4">
                    ⚡ Competencies
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Technical Skill Matrix
                  </h2>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveFilter(cat)}
                      className={`px-4 py-2 rounded-xl text-xs font-medium transition ${
                        activeFilter === cat
                          ? "bg-red-600 text-white shadow-lg shadow-red-600/25"
                          : "bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white border border-neutral-800"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {filteredSkills.map((skill, index) => (
                  <div 
                    key={index}
                    className="bg-neutral-900/50 border border-neutral-800/80 rounded-2xl p-6 hover:border-red-600/40 transition group"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <span className="font-bold text-white text-base group-hover:text-red-400 transition-colors">
                          {skill.name}
                        </span>
                        <span className="block text-xs text-neutral-500 font-mono mt-0.5">
                          {skill.category}
                        </span>
                      </div>
                      <span className="font-mono text-sm text-red-400 font-semibold">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full h-2 bg-neutral-950 rounded-full overflow-hidden p-0.5 border border-neutral-800">
                      <div 
                        className="h-full bg-gradient-to-r from-red-600 to-rose-500 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PROJECTS SECTION */}
          <section id="projects" className="py-24 border-t border-neutral-900 bg-neutral-950/50">
            <div className="max-w-6xl mx-auto px-6">
              <div className="max-w-3xl mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-mono mb-4">
                  💼 Portfolio
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Featured Projects & Work
                </h2>
                <p className="text-neutral-400 mt-4 text-lg">
                  Production-grade applications, decentralized services, and high-performance backends.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {portfolioData.projects.map((project) => (
                  <div 
                    key={project.id}
                    className="bg-neutral-900/70 border border-neutral-800 rounded-3xl p-8 flex flex-col justify-between hover:border-red-600/50 hover:shadow-2xl hover:shadow-red-600/10 transition-all group"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 font-mono font-bold">
                          {project.id.replace('project-', '')}
                        </div>
                        <div className="flex items-center gap-3">
                          <a 
                            href={project.github} 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xl transition"
                            title="View Source"
                          >
                            🐙
                          </a>
                          <a 
                            href={project.link} 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-2 bg-red-600 hover:bg-red-500 text-white rounded-xl transition shadow-md shadow-red-600/30 font-bold"
                            title="Visit Live Demo"
                          >
                            ↗
                          </a>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-white group-hover:text-red-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-red-400 font-mono mt-1">{project.tagline}</p>
                      </div>

                      <p className="text-neutral-400 text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-neutral-800 space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech, idx) => (
                          <span 
                            key={idx}
                            className="px-3 py-1 rounded-lg bg-neutral-950 border border-neutral-800 text-xs text-neutral-300 font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <a 
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-red-400 hover:text-red-300 transition"
                      >
                        Explore Project ↗
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* EXPERIENCE & EDUCATION SECTION */}
          <section id="experience" className="py-24 border-t border-neutral-900">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                
                {/* EDUCATION */}
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-mono mb-4">
                    🎓 Education
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-8">Academic Background</h3>

                  <div className="space-y-6">
                    {portfolioData.education.map((edu, idx) => (
                      <div key={idx} className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 space-y-3">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-white text-lg">{edu.degree}</h4>
                          <span className="text-xs font-mono px-3 py-1 bg-red-950 text-red-400 rounded-full border border-red-900/50">
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-red-400 font-medium text-sm">{edu.institution}</p>
                        <p className="text-neutral-400 text-sm">{edu.details}</p>
                      </div>
                    ))}

                    <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 space-y-3">
                      <h4 className="font-bold text-white text-base">Certifications & Training</h4>
                      <ul className="space-y-2 text-sm text-neutral-300">
                        {portfolioData.certifications.map((cert, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="text-red-500 font-bold">✓</span>
                            {cert}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* EXPERIENCE */}
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-mono mb-4">
                    🚀 Career & Experience
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-8">Professional Journey</h3>

                  <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-8 text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 mx-auto text-2xl font-bold">
                      🔥
                    </div>
                    <h4 className="font-bold text-white text-xl">Open Source Builder & Freelance Engineer</h4>
                    <p className="text-neutral-400 text-sm leading-relaxed max-w-md mx-auto">
                      Actively building scalable production systems, high-performance APIs, and open-source contributions. Ready for professional roles and impactful collaborations.
                    </p>
                    <div className="pt-2">
                      <a 
                        href="#contact" 
                        className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-medium text-sm transition shadow-lg shadow-red-600/25"
                      >
                        Get In Touch →
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* CONTACT SECTION */}
          <section id="contact" className="py-24 border-t border-neutral-900 bg-neutral-950/50">
            <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-mono">
                ✉️ Get in Touch
              </div>

              <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-500">exceptional</span> together.
              </h2>

              <p className="text-neutral-400 text-lg max-w-xl mx-auto">
                Whether you have a project in mind, want to discuss systems architecture, or just want to say hi — my inbox is always open.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <a 
                  href={`mailto:${portfolioData.email}`}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-semibold shadow-xl shadow-red-600/30 hover:scale-105 transition flex items-center justify-center gap-3"
                >
                  ✉️ {portfolioData.email}
                </a>
                <button
                  onClick={copyEmail}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-red-600/50 text-neutral-200 font-semibold transition flex items-center justify-center gap-3"
                >
                  {copied ? "✅ Copied to Clipboard!" : "📋 Copy Email Address"}
                </button>
              </div>

              <div className="pt-12 flex justify-center items-center gap-6 text-neutral-400">
                <a href={portfolioData.github} target="_blank" rel="noreferrer" className="p-3 bg-neutral-900 hover:bg-neutral-800 hover:text-white rounded-2xl border border-neutral-800 transition">
                  🐙
                </a>
                <a href={portfolioData.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-neutral-900 hover:bg-neutral-800 hover:text-white rounded-2xl border border-neutral-800 transition">
                  💼
                </a>
                <a href={portfolioData.twitter} target="_blank" rel="noreferrer" className="p-3 bg-neutral-900 hover:bg-neutral-800 hover:text-white rounded-2xl border border-neutral-800 transition">
                  🌐
                </a>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="border-t border-neutral-900 py-12 px-6">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-neutral-500 font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span>© {new Date().getFullYear()} Tanishq Sharma. All rights reserved.</span>
              </div>
              <div className="flex items-center gap-6">
                <button onClick={() => setMode("terminal")} className="hover:text-red-400 transition">
                  💻 Terminal Mode
                </button>
                <a href="#about" className="hover:text-neutral-300 transition">Back to top ↑</a>
              </div>
            </div>
          </footer>

        </div>
      )}

    </div>
  );
}
