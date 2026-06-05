import React, { useState, useEffect } from 'react';
import { Download, Menu, X, Code2 } from 'lucide-react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; value: ActiveTab }[] = [
    { label: 'Work', value: 'work' },
    { label: 'Tech Stack', value: 'tech' },
    { label: 'Dev Journal', value: 'journal' },
    { label: 'Contact', value: 'contact' }
  ];

  const handleDownloadResume = () => {
    // Generate a professional plain-text CV for Anderson Ocaña dynamically
    const cvText = `
=========================================
ANDERSON OCAÑA - FULL-STACK DEVELOPER
=========================================
Email: andru.ocatorres@gmail.com
Specialization: Automation, Clean Architecture, Relational Databases

SUMMARY:
Results-driven Full-stack software developer with extensive expertise in structuring high-performance background pipelines, scalable server back-ends, and robust automation suites. Specialized in Node.js/TypeScript, Python automation environments, and PostgreSQL optimizations.

CORE SKILLS:
- Languages: TypeScript, JavaScript, Python, SQL, Rust, Bash
- Back-end Frameworks: Express, Fastify, Nest.js, Nestjs/REST
- Databases: PostgreSQL, Redis, SQLite, MongoDB
- System Integration: Webhooks, REST APIs, Telegram Bot API, Discord API
- Automation: Playwright, Selenium, cron workflows, FS Watchers, headless browsers

SELECTED PROJECTS:
1. Clean Architecture Boilerplate
   - Domain-Driven Design layout built on Node.js and PostgreSQL.
   - Fully secure JWT rotation mechanism with strict Redis Blacklist rules.
   - Robust Knex database migrations pipeline.

2. Automation Suite
   - Python-driven robust file indexer and web scraping engines.
   - S3-compatible cloud storage automated synchronization.

3. System Integration Bots
   - Unified Event-Emitter bot frameworks managing massive community integrations across Telegram & Discord.

EXPERIENCE OVERVIEW:
- Backend & Automation Consultant (Freelance / Systems) | 2024 - Present
  - Designed, optimized, and deployed 45+ robust microservices.
  - Achieved query speedups of up to 17x through precise composite database indices.
- Software System Systems Integration Specialist | 2022 - 2024
  - Structured headless parsing processes saving teams ~22Hrs of manual data entries per week.

=========================================
Generated via DevEngine - Q4 2024
=========================================
`;

    const blob = new Blob([cvText.trim()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'anderson_ocana_resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <header 
      id="devengine-header"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/85 backdrop-blur-xl border-b border-outline-variant/30 py-3 shadow-lg' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="flex justify-between items-center px-6 max-w-7xl mx-auto">
        {/* Logo */}
        <div 
          onClick={() => setActiveTab('work')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="p-1 rounded bg-primary-container/20 border border-primary/20 group-hover:border-primary/50 transition-colors">
            <Code2 className="w-5 h-5 text-primary" />
          </div>
          <span className="font-sans text-lg font-bold text-on-surface tracking-tighter hover:text-primary transition-colors">
            DevEngine
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => setActiveTab(item.value)}
              className={`font-sans text-sm font-medium tracking-tight transition-colors duration-250 relative py-1 cursor-pointer ${
                activeTab === item.value 
                  ? 'text-primary' 
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {item.label}
              {activeTab === item.value && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Header Right Interactions */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={handleDownloadResume}
            className="flex items-center gap-2 px-3.5 py-1.5 border border-outline-variant rounded bg-surface shadow-sm hover:bg-surface-container hover:border-primary/40 active:scale-95 transition-all group cursor-pointer"
          >
            <span className="font-mono text-xs font-medium text-on-surface-variant group-hover:text-on-surface">
              Resume
            </span>
            <Download className="w-3.5 h-3.5 text-primary group-hover:translate-y-0.5 transition-transform" />
          </button>
          
          {/* Avatar Profile */}
          <div className="w-8 h-8 rounded-full border border-outline-variant/35 overflow-hidden shadow-inner">
            <img 
              alt="Anderson Ocaña" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJy8LfbdPLr2aETEnXZMcFkd9pOktc3Bt8JBrH0kHCzfCySL8Yct3Tvx2yYpelf34qTeveSi08Dy9jegbt00sg2yVDWoSBFzuZpZ7PRdPSPvUrQnDPAE3BgGjYNM3dSngNSs8yFBCKjjAHRQg-bK46t1R7BgFydVJN9TbXjZGpdwwXgILR7nnW3waWTvYcvLHDdPrEvLhpIUhLlPHa7q6Sdux3Zb5snp0Jjv0JV265iraBhPwl0AbAm4iMV24z9MbcoHcPPW3gYccf"
            />
          </div>
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex items-center gap-3 md:hidden">
          <button 
            onClick={handleDownloadResume}
            aria-label="Download Resume"
            className="p-1.5 border border-outline-variant rounded bg-surface active:scale-95 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 text-primary" />
          </button>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 border border-outline-variant rounded bg-surface active:scale-95 transition-all cursor-pointer"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-on-surface" /> : <Menu className="w-5 h-5 text-on-surface" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-outline-variant/40 py-4 px-6 shadow-2xl flex flex-col gap-4 animate-fade-in">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  setActiveTab(item.value);
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2 font-sans font-medium text-base tracking-tight ${
                  activeTab === item.value 
                    ? 'text-primary' 
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between">
            <span className="font-mono text-xs text-on-surface-variant">
              andru.ocatorres@gmail.com
            </span>
            <div className="w-7 h-7 rounded-full border border-outline-variant/35 overflow-hidden">
              <img 
                alt="Anderson Ocaña" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJy8LfbdPLr2aETEnXZMcFkd9pOktc3Bt8JBrH0kHCzfCySL8Yct3Tvx2yYpelf34qTeveSi08Dy9jegbt00sg2yVDWoSBFzuZpZ7PRdPSPvUrQnDPAE3BgGjYNM3dSngNSs8yFBCKjjAHRQg-bK46t1R7BgFydVJN9TbXjZGpdwwXgILR7nnW3waWTvYcvLHDdPrEvLhpIUhLlPHa7q6Sdux3Zb5snp0Jjv0JV265iraBhPwl0AbAm4iMV24z9MbcoHcPPW3gYccf"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
