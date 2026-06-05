import React, { useState, useEffect } from 'react';
import { ArrowRight, Terminal, Sparkles, Server, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { ActiveTab } from '../types';

interface HeroProps {
  onViewProjects: () => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Hero({ onViewProjects, setActiveTab }: HeroProps) {
  const [latency, setLatency] = useState(14.82);
  const [activeConnections, setActiveConnections] = useState(254);
  const [uptimePercent, setUptimePercent] = useState(99.982);
  const [isOptimized, setIsOptimized] = useState(false);
  const [optimizing, setOptimizing] = useState(false);

  // Simulate real-time stream updates for telemetry stats
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => {
        const delta = (Math.random() - 0.5) * 0.15;
        const target = isOptimized ? 2.45 : 14.8;
        const next = prev + (target - prev) * 0.2 + delta;
        return parseFloat(next.toFixed(2));
      });
      setActiveConnections(prev => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(120, Math.min(600, prev + delta));
      });
      setUptimePercent(prev => {
        if (Math.random() < 0.05) {
          return parseFloat(Math.max(99.95, Math.min(100.0, prev + (Math.random() - 0.5) * 0.01)).toFixed(3));
        }
        return prev;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isOptimized]);

  const runOptimization = () => {
    if (optimizing) return;
    setOptimizing(true);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step >= 5) {
        clearInterval(interval);
        setIsOptimized(!isOptimized);
        setOptimizing(false);
      }
    }, 450);
  };

  return (
    <section 
      id="devengine-hero"
      className="relative px-6 pt-16 md:pt-24 pb-16 md:pb-24 max-w-7xl mx-auto overflow-hidden grid-bg"
    >
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
        
        {/* Left Column - Biography/Introduction */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          
          {/* Status Chip */}
          <div className="flex items-center gap-2 self-start">
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded border border-primary/25 bg-primary/10 text-primary font-mono text-xs shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for projects & consultancy
            </span>
            <span className="text-outline-variant">•</span>
            <span className="font-mono text-xs text-on-surface-variant font-medium">Q4 2024</span>
          </div>

          {/* Heading */}
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-[54px] text-on-surface tracking-tight font-extrabold leading-[1.08] text-left">
            Building scalable systems <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-fixed-dim to-secondary">
              with architectural discipline.
            </span>
          </h1>

          {/* Body */}
          <p className="font-sans text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed text-left">
            Anderson Ocaña. Full-stack developer specializing in automation, clean architecture, and system integration. 
            Architecting foundational back-ends for long-term scalability and absolute performance.
          </p>

          {/* Call-to-action active buttons */}
          <div className="flex flex-wrap gap-4 mt-2">
            <button
              onClick={onViewProjects}
              className="px-5 py-2.5 bg-primary-container text-on-primary-container font-mono text-xs font-bold rounded-lg hover:bg-opacity-90 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-primary-container/25"
            >
              View Projects 
              <ArrowRight className="w-4 h-4 text-primary" />
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className="px-5 py-2.5 border border-outline-variant text-on-surface font-mono text-xs font-bold rounded-lg hover:bg-surface-container-low hover:border-primary/30 active:scale-95 transition-all flex items-center gap-2 cursor-pointer bg-surface/50"
            >
              <Terminal className="w-4 h-4 text-primary" /> 
              Handshake Handshake
            </button>
          </div>

          {/* Quick Real-Time Micro Telemetry Stats */}
          <div className="grid grid-cols-3 gap-4 border-t border-outline-variant/35 pt-6 mt-4">
            <div>
              <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">System Latency</p>
              <p className="font-sans text-lg font-bold text-primary mt-1 flex items-baseline gap-1">
                {optimizing ? (
                  <span className="animate-pulse text-xs text-secondary">Optimizing...</span>
                ) : (
                  <>
                    {latency} <span className="text-xs font-normal text-on-surface-variant">ms</span>
                  </>
                )}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">Telemetry Links</p>
              <p className="font-sans text-lg font-bold text-secondary mt-1">
                {activeConnections} <span className="text-[10px] font-normal text-on-surface-variant">ports</span>
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">Monitor Uptime</p>
              <p className="font-sans text-lg font-bold text-tertiary mt-1">
                {uptimePercent}%
              </p>
            </div>
          </div>

        </div>

        {/* Right Column - Rust IDE Panel Visual */}
        <div className="lg:col-span-5 w-full flex flex-col gap-4">
          
          <div className="w-full rounded-xl border border-outline-variant/20 bg-gradient-to-br from-surface-container-lowest to-transparent p-5 flex flex-col gap-4 shadow-xl relative overflow-hidden group">
            
            {/* Soft decorative ambient grid behind editor */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl pointer-events-none opacity-40 group-hover:scale-110 transition-transform duration-700" />
            
            {/* Header / Dots */}
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/30 border border-rose-500/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/30 border border-amber-500/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/30 border border-emerald-500/50" />
                <span className="ml-2 font-mono text-xs text-on-surface-variant">engine_core.rs</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-surface border border-outline-variant/50 font-mono text-[9px] text-on-surface-variant uppercase">
                  Rust v1.82
                </span>
              </div>
            </div>

            {/* Code Code Code */}
            <pre className="font-mono text-xs text-on-surface-variant leading-relaxed overflow-x-auto select-none bg-[#050505]/40 p-3 rounded-lg border border-outline-variant/10">
<code><span className="text-primary italic">struct</span> <span className="text-tertiary">System</span> &#123;
    id: <span className="text-secondary">UUID</span>,
    latency: <span className="text-secondary">{isOptimized ? 'f32' : 'f64'}</span>,
    active: <span className="text-secondary">bool</span>,
&#125;

<span className="text-primary italic">impl</span> <span className="text-tertiary">Precision</span> <span className="text-primary">for</span> <span className="text-tertiary">Engine</span> &#123;
    <span className="text-primary italic">fn</span> <span className="text-tertiary">optimize</span>(&amp;<span class="text-primary">self</span>) -&gt; <span className="text-secondary">Result</span>&lt;()&gt; &#123;
        <span className="text-outline-variant">// Calculating delta for high-perf cycle</span>
        <span className="text-primary">let</span> delta = <span className="text-primary">self</span>.metrics.capture()?;
        <span className="text-primary">self</span>.core.execute(delta)
    &#125;
&#125;</code>
            </pre>

            {/* Interactive Compilation simulation command */}
            <div className="flex items-center justify-between border-t border-outline-variant/20 pt-3 text-xs">
              <div className="flex items-center gap-2 text-on-surface-variant font-mono">
                <Server className="w-3.5 h-3.5 text-primary" />
                <span>Compiler Status: </span>
                <span className={`font-semibold ${isOptimized ? 'text-emerald-400' : 'text-primary'}`}>
                  {optimizing ? 'Building...' : isOptimized ? 'Zero Footprint' : 'Active'}
                </span>
              </div>
              
              <button 
                onClick={runOptimization}
                className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono rounded border border-primary/20 bg-primary/5 hover:bg-primary/10 active:scale-95 transition-all text-primary cursor-pointer"
              >
                <Sparkles className={`w-3 h-3 ${optimizing ? 'animate-spin' : ''}`} />
                {isOptimized ? 'Revert Optimizations' : 'Run Compiler'}
              </button>
            </div>

            {/* Virtual Telemetry output monitor */}
            <div className="mt-1 bg-black/60 p-2.5 rounded border border-outline-variant/30 font-mono text-[10px] text-on-surface-variant flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-400 font-semibold">[INFO]</span>
                <span>Sub-system online. Executing loop dispatcher in 12ms.</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-400 font-semibold">[INFO]</span>
                <span>Latency profiling: {latency}ms Average. Optimizations {isOptimized ? 'ON' : 'OFF'}.</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
