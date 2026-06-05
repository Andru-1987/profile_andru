import React, { useState } from 'react';
import { FileCode, Calendar, Sparkles, Database, Code2, Cpu, ChevronRight, Activity } from 'lucide-react';
import { journalLogs } from '../data';
import { JournalLog } from '../types';

export default function JournalLogs() {
  const [expandedLogId, setExpandedLogId] = useState<string | null>(journalLogs[0]?.id || null);

  const categoryIcons = {
    optimization: <Activity className="w-4 h-4 text-primary" />,
    system: <Cpu className="w-4 h-4 text-secondary" />,
    automation: <Code2 className="w-4 h-4 text-tertiary" />,
    design: <FileCode className="w-4 h-4 text-emerald-400" />
  };

  return (
    <section 
      id="dev-journal" 
      className="px-6 py-12 max-w-7xl mx-auto border-t border-outline-variant/20 grid-bg text-left"
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        
        {/* Title Details */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary-container/15 border border-primary/20">
              <FileCode className="w-5 h-5 text-primary" />
            </div>
            <h2 className="font-sans text-2xl font-bold text-on-surface tracking-tight">Systems Engineering Logs</h2>
          </div>
          <p className="font-sans text-sm text-on-surface-variant max-w-2xl leading-relaxed">
            Direct telemetry dispatches, optimization audits, and architectural conclusions from active codebase repositories.
          </p>
        </div>

        {/* List of Logs */}
        <div className="flex flex-col gap-4">
          {journalLogs.map((log: JournalLog) => {
            const isExpanded = expandedLogId === log.id;
            
            return (
              <div 
                key={log.id}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isExpanded 
                    ? 'bg-surface border-primary/40 shadow-lg shadow-primary/5' 
                    : 'border-outline-variant/35 bg-surface-container-lowest/50 hover:bg-surface-container-low hover:border-outline-variant'
                }`}
              >
                {/* Header Block click to toggle */}
                <div 
                  onClick={() => setExpandedLogId(isExpanded ? null : log.id)}
                  className="p-5 flex justify-between items-start cursor-pointer hover:bg-surface-container-low/40 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-2.5 md:gap-4">
                    {/* Timestamp & Type */}
                    <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{log.timestamp}</span>
                    </div>

                    <span className="hidden md:inline text-outline-variant/50">•</span>

                    {/* Category Label Chip */}
                    <div className="flex items-center gap-1.5 self-start">
                      {categoryIcons[log.category]}
                      <span className="font-mono text-[10px] uppercase font-bold tracking-wider text-on-surface-variant">
                        {log.category}
                      </span>
                    </div>
                  </div>

                  {/* Indicator arrow */}
                  <ChevronRight className={`w-4 h-4 text-on-surface-variant transition-transform duration-250 shrink-0 ${
                    isExpanded ? 'rotate-90 text-primary' : ''
                  }`} />
                </div>

                {/* Inner Preview segment inside Header Card */}
                <div 
                  onClick={() => setExpandedLogId(isExpanded ? null : log.id)}
                  className="px-5 pb-5 pt-1 flex flex-col gap-1 cursor-pointer select-none"
                >
                  <h3 className={`font-sans text-lg font-bold tracking-tight text-left transition-colors ${
                    isExpanded ? 'text-primary' : 'text-on-surface hover:text-primary'
                  }`}>
                    {log.title}
                  </h3>
                  <p className="font-sans text-[13px] text-on-surface-variant leading-relaxed text-left max-w-3xl mt-1">
                    {log.description}
                  </p>
                </div>

                {/* Expanded telemetry metrics results & logs code notes */}
                {isExpanded && (
                  <div className="px-5 pb-6 border-t border-outline-variant/20 pt-5 bg-black/30 flex flex-col gap-5 text-left">
                    
                    {/* Stats strip */}
                    {log.stats && log.stats.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl border border-outline-variant/30 bg-background/80 relative overflow-hidden">
                        {log.stats.map((stat, i) => (
                          <div key={i} className="flex flex-col gap-1">
                            <span className="font-mono text-[9px] uppercase tracking-wider text-on-surface-variant font-bold">
                              {stat.label}
                            </span>
                            <span className="font-sans text-base font-extrabold text-primary flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-primary" />
                              {stat.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Detailed textual notes from terminal output */}
                    {log.details && (
                      <div className="flex flex-col gap-2.5">
                        <span className="font-mono text-[10px] uppercase font-bold text-on-surface-variant tracking-wider border-b border-outline-variant/10 pb-1">
                          Terminal logs & compilation reports
                        </span>
                        
                        <div className="p-4 rounded-lg bg-black/60 border border-outline-variant/20 font-mono text-xs leading-relaxed text-on-surface-variant overflow-x-auto whitespace-pre-wrap max-h-60 overflow-y-auto">
                          <code className="text-secondary">{`$ devengine --audit-logs ${log.id}\n`}</code>
                          <code className="text-[#a4c9ff]/90">{`[AUDIT STARTED] Loading environment parameters...\n`}</code>
                          <code className="text-on-surface-variant">{log.details}\n</code>
                          <code className="text-emerald-400 font-semibold">{`\n[STATUS: OK] Audit completed successfully.`}</code>
                        </div>
                      </div>
                    )}

                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
