import React, { useState } from 'react';
import { LayoutGrid, ExternalLink, Github, X, SquareTerminal, Wrench, ShieldAlert } from 'lucide-react';
import { Project } from '../types';
import { projects } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectGridProps {
  onContactClick: () => void;
}

export default function ProjectGrid({ onContactClick }: ProjectGridProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'systems' | 'automation'>('all');

  const filteredProjects = projects.filter(p => {
    if (activeFilter === 'all') return true;
    return p.category === activeFilter;
  });

  return (
    <section 
      id="projects-section" 
      className="px-6 py-12 max-w-7xl mx-auto border-t border-outline-variant/20"
    >
      {/* Header and Filter list */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-primary-container/15 border border-primary/20">
            <LayoutGrid className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-sans text-2xl font-bold text-on-surface tracking-tight">Active Repositories</h2>
        </div>

        {/* Filter Tab Chips */}
        <div className="flex gap-2 bg-surface p-1 rounded-lg border border-outline-variant/35 text-xs font-mono">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
              activeFilter === 'all' 
                ? 'bg-primary-container text-on-primary-container font-semibold' 
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            All Systems
          </button>
          <button
            onClick={() => setActiveFilter('systems')}
            className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
              activeFilter === 'systems' 
                ? 'bg-primary-container text-on-primary-container font-semibold' 
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Core Services
          </button>
          <button
            onClick={() => setActiveFilter('automation')}
            className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
              activeFilter === 'automation' 
                ? 'bg-primary-container text-on-primary-container font-semibold' 
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Automations
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full border border-outline-variant text-[11px] font-mono font-medium text-on-surface-variant bg-surface/40">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span>{filteredProjects.length} Items Indexed</span>
        </div>

      </div>

      {/* 3-Column Repository Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProjects.map((project, idx) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="group aspect-[4/5] rounded-xl border border-outline bg-surface-container-lowest relative overflow-hidden flex flex-col transition-all duration-350 hover:border-primary/50 hover:bg-surface-container-low hover:shadow-lg hover:shadow-primary/5 cursor-pointer"
          >
            {/* Visual background image block with blur and dark gradient overlay */}
            <div className="absolute inset-0 opacity-12 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none">
              <img 
                alt={project.title} 
                className="w-full h-full object-cover grayscale brightness-75 scale-100 group-hover:scale-105 transition-transform duration-500" 
                referrerPolicy="no-referrer"
                src={project.imageUrl}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-transparent" />
            </div>

            {/* Glowing corner effect */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            {/* Inner Content positioned at the bottom */}
            <div className="flex-grow p-5 flex flex-col justify-end relative z-20">
              
              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {project.tags.map(tag => (
                  <span 
                    key={tag}
                    className="font-mono text-[9px] px-2 py-0.5 border border-outline-variant rounded bg-surface/60 text-on-surface-variant font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3 className="font-sans text-lg font-bold text-on-surface group-hover:text-primary transition-colors tracking-tight text-left">
                {project.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-[13px] text-on-surface-variant mt-1.5 leading-relaxed text-left">
                {project.description}
              </p>

              {/* Interactive Hover Prompt */}
              <div className="mt-4 flex items-center gap-1 text-[11px] font-mono text-primary opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-250">
                <span>Inspect System Blueprint</span>
                <ExternalLink className="w-3 h-3" />
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Slide-out/Overlay System Details Modal Panel */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Blur overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Main Modal Shell Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-2xl bg-surface-container border border-outline-variant rounded-xl p-6 md:p-8 overflow-hidden shadow-2xl z-25 max-h-[85vh] overflow-y-auto"
            >
              {/* Cover Blur Ambient background */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

              {/* Close Button Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg border border-outline-variant/40 bg-surface hover:bg-surface-container-high transition-colors text-on-surface-variant hover:text-on-surface active:scale-95 cursor-pointer z-50"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title Section */}
              <div className="flex flex-col gap-1.5 text-left mb-6">
                <div className="flex flex-wrap gap-1.5 mb-1.5">
                  <span className="font-mono text-[9px] uppercase font-bold text-primary tracking-wider border border-primary/20 px-2 py-0.5 rounded bg-primary/5">
                    {selectedProject.category}
                  </span>
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="font-mono text-[10px] text-on-surface-variant font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-sans text-2xl font-bold text-on-surface">
                  {selectedProject.title}
                </h3>
                <p className="font-sans text-sm text-on-surface-variant mt-1">
                  {selectedProject.description}
                </p>
              </div>

              {/* Grid content split into Key Features & Architecture notes */}
              <div className="flex flex-col gap-6 text-left">
                
                {/* Image Showcase banner */}
                <div className="w-full h-44 rounded-lg overflow-hidden border border-outline-variant/30 relative">
                  <img 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover grayscale brightness-50"
                    referrerPolicy="no-referrer"
                    src={selectedProject.imageUrl}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 flex gap-2">
                    <span className="font-mono text-[10px] bg-black/60 border border-outline-variant/30 px-2 py-1 rounded text-emerald-400 font-semibold flex items-center gap-1">
                      <SquareTerminal className="w-3 h-3" />
                      Compiled successfully
                    </span>
                  </div>
                </div>

                {/* Key Features Block */}
                <div>
                  <h4 className="font-mono text-xs font-bold text-primary tracking-widest uppercase mb-3 flex items-center gap-1.5 border-b border-outline-variant/20 pb-1">
                    <Wrench className="w-3.5 h-3.5 text-primary" />
                    Technical Capabilities
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {selectedProject.keyFeatures.map((feat, i) => (
                      <li key={i} className="flex gap-2 items-start text-sm text-on-surface-variant leading-relaxed">
                        <span className="font-mono text-primary font-bold mt-0.5">↳</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Architecture Constraints */}
                {selectedProject.architectureNotes && (
                  <div className="p-4 rounded-lg border border-outline-variant/30 bg-black/45">
                    <h4 className="font-mono text-xs font-bold text-tertiary tracking-widest uppercase mb-2 flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 text-tertiary" />
                      System Architectural Bounds
                    </h4>
                    <p className="font-mono text-xs text-on-surface-variant leading-relaxed">
                      {selectedProject.architectureNotes}
                    </p>
                  </div>
                )}

              </div>

              {/* Footer action buttons inside modal */}
              <div className="flex items-center justify-between border-t border-outline-variant/20 pt-5 mt-6">
                <span className="font-mono text-[10px] text-on-surface-variant">
                  Source target: private cloud
                </span>
                
                <div className="flex gap-3">
                  <button 
                    onClick={() => {
                      setSelectedProject(null);
                      onContactClick();
                    }}
                    className="px-3 py-1.5 text-xs font-mono font-bold rounded border border-outline-variant bg-surface hover:bg-surface-container hover:text-primary transition-colors text-on-surface active:scale-95 cursor-pointer"
                  >
                    Request Integration details
                  </button>
                  {selectedProject.githubUrl && (
                    <a 
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 text-xs font-mono font-bold rounded bg-primary-container text-on-primary-container hover:bg-opacity-90 transition-colors flex items-center gap-1.5 active:scale-95 cursor-pointer text-decoration-none"
                    >
                      <Github className="w-3 h-3" />
                      Github Source
                    </a>
                  )}
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
