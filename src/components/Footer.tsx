import React from 'react';
import { Github, Linkedin, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer 
      id="devengine-footer"
      className="w-full py-10 border-t border-outline-variant/20 bg-surface-container-lowest text-left"
    >
      <div className="flex flex-col md:flex-row justify-between items-center px-6 max-w-7xl mx-auto gap-6">
        
        {/* Core identifier */}
        <div className="flex flex-col gap-1 items-center md:items-start select-none">
          <span className="font-sans text-sm font-bold text-primary tracking-tight">DevEngine</span>
          <p className="font-mono text-xs text-on-surface-variant font-medium">
            © 2024 Anderson Ocaña. Built with architectural precision.
          </p>
        </div>

        {/* Links Column */}
        <div className="flex flex-wrap gap-6 items-center justify-center font-mono text-xs">
          <a 
            href="https://github.com/andru-oca" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors duration-200 text-decoration-none"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
          <a 
            href="https://linkedin.com/in/anderson-ocaña" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors duration-200 text-decoration-none"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
          <a 
            href="#" 
            className="flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors duration-200 text-decoration-none"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Source Code</span>
          </a>
        </div>

      </div>
    </footer>
  );
}
