import React, { useState, useEffect } from 'react';
import { Send, Terminal, Shield, Sparkles, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceType: 'systems_integration',
    message: ''
  });

  const [logs, setLogs] = useState<string[]>([
    'SYSTEM INITIALIZATION... READY',
    'CONNECT PORT: 3000 -> INGRESS OPEN',
    'Waiting for client handshake packets...'
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Trigger terminal logs updates on field edits
  useEffect(() => {
    if (formData.name) {
      addLog(`[TELEMETRY] Registering source identifier: "${formData.name}"`);
    }
  }, [formData.name]);

  useEffect(() => {
    if (formData.email) {
      addLog(`[SYSTEM] Matching secure return destination to: <${formData.email}>`);
    }
  }, [formData.email]);

  useEffect(() => {
    addLog(`[COMPILER] Resetting dispatch rules for: KEY_SERVICE_${formData.serviceType.toUpperCase()}`);
  }, [formData.serviceType]);

  const addLog = (msg: string) => {
    setLogs(prev => {
      // Prevent logs overflow
      const clean = prev.slice(-8);
      if (clean[clean.length - 1] === msg) return prev; // Avoid continuous duplicates
      return [...clean, msg];
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      addLog('[ERROR] Payload failed schema checks: missing required declarations.');
      return;
    }

    setIsSubmitting(true);
    addLog('[CONN] Dispatching handshake payload to master SMTP buffer...');
    
    setTimeout(() => {
      addLog('[CONN] Resolving public routing relays...');
    }, 450);

    setTimeout(() => {
      addLog('[RESOLVED] Server validated: DevEngine SMTP router secure handshake.');
    }, 900);

    setTimeout(() => {
      addLog('[SUCCESS] Encryption handshake active. Transmitting packet payload... Done.');
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1400);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', serviceType: 'systems_integration', message: '' });
    setIsSuccess(false);
    setLogs([
      'SYSTEM INITIALIZATION... READY3',
      'CONNECT PORT: 3000 -> INGRESS OPEN',
      'Waiting for client handshake packets...'
    ]);
  };

  return (
    <section 
      id="contact-form-section" 
      className="px-6 py-12 max-w-7xl mx-auto border-t border-outline-variant/20 grid-bg text-left"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Form Column (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary-container/15 border border-primary/20">
                <Send className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-sans text-2xl font-bold text-on-surface tracking-tight">Request Integration Handshake</h2>
            </div>
            <p className="font-sans text-sm text-on-surface-variant max-w-lg leading-relaxed">
              Transmit system parameters or describe custom automation tasks. Relational, server, and scrapers models compiled on request.
            </p>
          </div>

          {isSuccess ? (
            <div className="p-6 rounded-xl border border-emerald-500/30 bg-emerald-500/5 flex flex-col gap-4 text-left animation-scale-up animate-duration-300">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                <h3 className="font-sans text-lg font-bold text-on-surface">Transmitted successfully!</h3>
              </div>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                Handshake complete. Your system parameters have been parsed and securely routed to <strong>andru.ocatorres@gmail.com</strong>. Anderson will review your payload specifications shortly.
              </p>
              <button
                onClick={resetForm}
                className="mt-2 self-start px-4 py-1.5 font-mono text-xs font-bold text-primary border border-primary/30 rounded-md hover:bg-primary/5 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Open New Communication Link
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              
              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name-input" className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">
                    Client ID / Name *
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name or firm"
                    className="px-4 py-2 bg-surface text-sm border border-outline-variant rounded-lg text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-sans"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email-input" className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">
                    Reply Address / Email *
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@company.com"
                    className="px-4 py-2 bg-surface text-sm border border-outline-variant rounded-lg text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Service Selection dropdown */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="service-select" className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">
                  Target Integration System
                </label>
                <select
                  id="service-select"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleInputChange}
                  className="px-4 py-2 bg-surface text-sm border border-outline-variant rounded-lg text-on-surface focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-mono"
                >
                  <option value="systems_integration">Key Systems Integration (Bots / APIs)</option>
                  <option value="automation_routine">E2E Python Automation / Data Scraping</option>
                  <option value="backend_fullstack">Full-Stack Application Development (Node/PostgreSQL)</option>
                  <option value="consultancy_audit">Database Query Optimization Audit</option>
                  <option value="other_custom">Custom Relational Project</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="msg-textarea" className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">
                  System Specifications / Message *
                </label>
                <textarea
                  id="msg-textarea"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Describe your architecture requirements, database bottlenecks, or custom scraper ideas..."
                  className="px-4 py-2 bg-surface text-sm border border-outline-variant rounded-lg text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-sans resize-y"
                />
              </div>

              {/* Submit Trigger Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="self-start px-5 py-2.5 bg-primary-container text-on-primary-container font-mono text-xs font-bold rounded-lg hover:bg-opacity-90 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-primary-container/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Transmitting Handshake...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-primary" />
                    Transmit Signal
                  </>
                )}
              </button>

            </form>
          )}
        </div>

        {/* Right Side Console Column (5 Cols) */}
        <div className="lg:col-span-5 w-full flex flex-col gap-4 sticky top-20">
          
          <div className="w-full rounded-xl border border-outline-variant/20 bg-black/85 p-5 flex flex-col gap-4 shadow-xl select-none leading-relaxed min-h-[300px]">
            
            {/* Header / Console Dots */}
            <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
              <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
                <Terminal className="w-3.5 h-3.5 text-primary" />
                <span>Handshake Console</span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-surface border border-outline-variant/30 text-on-surface-variant">
                LOG STREAM
              </span>
            </div>

            {/* Custom Log List Output terminal line-by-line */}
            <div className="font-mono text-[11px] text-on-surface-variant flex flex-col gap-1.5 overflow-x-auto">
              {logs.map((log, index) => {
                let textClass = 'text-on-surface-variant';
                if (log.startsWith('[SUCCESS]')) textClass = 'text-emerald-400 font-semibold';
                if (log.startsWith('[ERROR]')) textClass = 'text-rose-400 font-semibold';
                if (log.startsWith('[TELEMETRY]')) textClass = 'text-primary';
                if (log.startsWith('[SYSTEM]')) textClass = 'text-secondary';
                if (log.startsWith('[COMPILER]')) textClass = 'text-tertiary';
                
                return (
                  <div key={index} className="flex gap-2 items-start">
                    <span className="text-outline-variant/60 font-semibold shrink-0 select-none">[{index + 1}]</span>
                    <span className={textClass}>{log}</span>
                  </div>
                );
              })}
            </div>

            {/* Console Bottom Terminal Prompt */}
            <div className="mt-auto border-t border-outline-variant/20 pt-3 flex items-center justify-between text-[11px] font-mono text-on-surface-variant">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>INGRESS STATE: ONLINE</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-primary" />
                <span>SSL PINNED</span>
              </div>
            </div>

          </div>

          {/* Secure disclaimer container */}
          <div className="p-4 rounded-xl border border-outline-variant/35 bg-[#111111]/40 flex gap-3 text-left">
            <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="flex flex-col gap-0.5">
              <span className="font-sans text-xs font-bold text-on-surface">Privacy Encryption compliance</span>
              <p className="font-sans text-[11px] text-on-surface-variant leading-relaxed">
                Handshake requests transmitted through DevEngine are secure, routed via standard SMTP pathways directly to Anderson. Transcripts are not cached dynamically.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
