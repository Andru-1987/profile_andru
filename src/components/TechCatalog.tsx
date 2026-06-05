import React, { useState } from 'react';
import { Cpu, Search, Check, Gauge, Sparkles, Server } from 'lucide-react';
import { techSkills } from '../data';
import { TechItem } from '../types';

export default function TechCatalog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'languages' | 'databases' | 'frameworks' | 'automation'>('all');
  const [selectedSkill, setSelectedSkill] = useState<TechItem | null>(techSkills[0] || null);

  const categories = [
    { label: 'All Tech', value: 'all' },
    { label: 'Languages', value: 'languages' },
    { label: 'Databases', value: 'databases' },
    { label: 'Frameworks & Libs', value: 'frameworks' },
    { label: 'Automation & E2E', value: 'automation' }
  ];

  const filteredSkills = techSkills.filter(skill => {
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section 
      id="tech-catalog" 
      className="px-6 py-12 max-w-7xl mx-auto border-t border-outline-variant/20 grid-bg text-left"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 7 Columns - Search and Lists */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary-container/15 border border-primary/20">
                <Cpu className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-sans text-2xl font-bold text-on-surface tracking-tight">Technical Capability Index</h2>
            </div>
            <p className="font-sans text-sm text-on-surface-variant max-w-lg leading-relaxed">
              Strictly selected tech suite optimized for low-footprint automation, structured API middleware, and sub-second query performance.
            </p>
          </div>

          {/* Filtering and Search Controls */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between border-b border-outline-variant/20 pb-4">
            
            {/* Search Input */}
            <div className="relative flex-grow max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-on-surface-variant">
                <Search className="w-4 h-4 text-outline" />
              </span>
              <input
                type="text"
                placeholder="Query name, optimization target, or feature..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-surface text-sm border border-outline-variant rounded-lg text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-mono"
              />
            </div>

            {/* Total Results */}
            <span className="font-mono text-xs text-on-surface-variant text-right hidden sm:inline">
              {filteredSkills.length} matches indexed
            </span>

          </div>

          {/* Horizontal Category Tab Bar */}
          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value as any)}
                className={`px-3 py-1.5 rounded border transition-colors cursor-pointer ${
                  activeCategory === cat.value 
                    ? 'bg-primary/10 border-primary text-primary font-bold shadow-inner' 
                    : 'border-outline-variant/30 text-on-surface-variant hover:text-on-surface hover:border-outline-variant'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Table / Grid list of skills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                onClick={() => setSelectedSkill(skill)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                  selectedSkill?.name === skill.name 
                    ? 'bg-surface border-primary/50 shadow-inner shadow-primary/5' 
                    : 'border-outline-variant/35 bg-surface-container-lowest/60 hover:bg-surface-container-low hover:border-outline-variant'
                }`}
              >
                <div className="flex flex-col gap-1 text-left">
                  <span className="font-sans text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                    {skill.name}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-on-surface-variant font-semibold">
                    {skill.category}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`font-mono text-[10px] px-2 py-0.5 rounded-full border ${
                    skill.level === 'Expert' 
                      ? 'bg-primary/5 border-primary/20 text-primary font-bold' 
                      : skill.level === 'Advanced' 
                        ? 'bg-secondary/5 border-secondary/20 text-secondary' 
                        : 'bg-tertiary/5 border-tertiary/20 text-tertiary'
                  }`}>
                    {skill.level}
                  </span>
                </div>
              </div>
            ))}

            {filteredSkills.length === 0 && (
              <div className="sm:col-span-2 py-8 text-center text-on-surface-variant font-mono text-xs border border-dashed border-outline-variant/30 rounded-xl bg-black/20">
                No matching technologies indexed. Try active search queries.
              </div>
            )}
          </div>
        </div>

        {/* Right 5 Columns - Interactive Inspector Drawer Panel */}
        <div className="lg:col-span-5 h-full relative">
          
          <div className="sticky top-20 rounded-xl border border-outline-variant/20 bg-[#111111]/70 backdrop-blur-xl p-5 md:p-6 flex flex-col gap-5 shadow-xl overflow-hidden min-h-[400px]">
            
            {/* Ambient visual overlay inside inspector */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            <div className="border-b border-outline-variant/20 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-mono text-xs text-on-surface-variant">
                <Gauge className="w-3.5 h-3.5 text-primary" />
                <span>Compiler Inspector</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            {selectedSkill ? (
              <div className="flex flex-col gap-5 text-left animation-fade-in animate-duration-300">
                
                {/* Header info */}
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-sans text-xl font-bold text-on-surface">
                      {selectedSkill.name}
                    </h3>
                    <span className="font-mono text-xs text-primary font-bold border border-primary/20 px-2.5 py-0.5 rounded bg-primary/5">
                      {selectedSkill.level}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest mt-1 block font-semibold">
                    System component: {selectedSkill.category}
                  </span>
                </div>

                {/* Scope statement */}
                <div className="p-3.5 rounded-lg bg-black/40 border border-outline-variant/30 font-mono text-[11px] leading-relaxed text-on-surface-variant">
                  <span className="text-secondary font-bold">@scope_description:</span> {selectedSkill.description}
                </div>

                {/* System Metrics telemetry banner */}
                {selectedSkill.metrics && (
                  <div className="flex flex-col gap-2 p-4 rounded-lg bg-[#111111] border border-outline-variant/30 relative overflow-hidden">
                    <div className="absolute -right-4 -bottom-4 opacity-[0.03]">
                      <Server className="w-16 h-16" />
                    </div>
                    
                    <span className="font-mono text-[9px] uppercase tracking-wider text-on-surface-variant font-bold">
                      Telemetry Production Record
                    </span>
                    <span className="font-sans text-base font-bold text-primary flex items-center gap-1.5 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5 text-primary" />
                      {selectedSkill.metrics}
                    </span>
                  </div>
                )}

                {/* Architectural compliance bullet statements */}
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-[10px] uppercase font-bold text-on-surface-variant tracking-wider border-b border-outline-variant/10 pb-1">
                    System compliance rules
                  </span>
                  
                  <div className="flex items-start gap-2.5 text-xs text-on-surface-variant leading-relaxed">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Adheres fully to declarative object-oriented design standards.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-on-surface-variant leading-relaxed">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Type compilation audited under standard Node or Python telemetry runners.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-on-surface-variant leading-relaxed">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Memory pools watched actively to prevent leak escalations during loops.</span>
                  </div>
                </div>

              </div>
            ) : (
              <div className="flex-grow flex flex-col justify-center items-center text-center text-on-surface-variant font-mono text-xs">
                <span>Select a technical artifact from the catalog to index telemetry metrics.</span>
              </div>
            )}

            {/* Simulated telemetry output stream in the lower segment */}
            <div className="mt-auto bg-black/60 p-3 rounded-lg border border-outline-variant/20 font-mono text-[10px] text-on-surface-variant flex flex-col gap-1 text-left select-none leading-relaxed">
              <div className="flex items-baseline gap-1 text-on-surface-variant/75">
                <span className="text-primary font-bold">#</span>
                <span>telemetry_stream ready</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-emerald-400 font-bold">&gt;</span>
                <span>Active engine: {selectedSkill ? selectedSkill.name : 'System Core'} v1.0.4</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
