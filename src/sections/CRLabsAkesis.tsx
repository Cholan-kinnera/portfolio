import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { akesisData, crlabsData } from '../data/portfolioData';
import { useCursor } from '../context/CursorContext';
import { useSound } from '../audio/SoundContext';
import {
  AlertCircle,
  CheckCircle2,
  Play,
  RotateCcw,
  ArrowUpRight,
  X,
  Cpu,
  Workflow,
  Sparkles,
  Terminal,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export const CRLabsAkesis: React.FC = () => {
  const { setCursorMode, resetCursor } = useCursor();
  const { playHover, playClick, playPipelineStep, playResolution } = useSound();

  // Interactive Living Pipeline State
  const [pipelinePhase, setPipelinePhase] = useState<
    'idle' | 'detecting' | 'analyzing' | 'decision' | 'action' | 'verified'
  >('idle');
  const [showImmersiveDeepDive, setShowImmersiveDeepDive] = useState<boolean>(false);
  const [activeDeepDiveTab, setActiveDeepDiveTab] = useState<string>('overview');

  // Subtle 3D tilt & parallax for the large product surface
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    damping: 25,
    stiffness: 200,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    damping: 25,
    stiffness: 200,
  });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleCardMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    resetCursor();
  };

  // Automated Interactive Simulation Sequence
  const runDiagnosticSimulation = () => {
    playClick();
    setPipelinePhase('detecting');
    playPipelineStep(0);

    setTimeout(() => {
      setPipelinePhase('analyzing');
      playPipelineStep(1);
    }, 700);

    setTimeout(() => {
      setPipelinePhase('decision');
      playPipelineStep(2);
    }, 1450);

    setTimeout(() => {
      setPipelinePhase('action');
      playPipelineStep(3);
    }, 2200);

    setTimeout(() => {
      setPipelinePhase('verified');
      playResolution();
    }, 2950);
  };

  const resetDiagnosticSimulation = () => {
    playClick();
    setPipelinePhase('idle');
  };

  const pipelineStages = [
    { key: 'detecting', label: '01 / DETECT', desc: 'Ingesting Build #1842 trace & logs' },
    { key: 'analyzing', label: '02 / ANALYZE', desc: 'Contextual anomaly pattern isolation' },
    { key: 'decision', label: '03 / DECIDE', desc: 'Synthesizing schema migration fix' },
    { key: 'action', label: '04 / ACT', desc: 'Executing patch in container sandbox' },
    { key: 'verified', label: '05 / VERIFY', desc: 'All deployment release gates cleared' },
  ];

  const deepDiveTabs = [
    { id: 'overview', label: '01 / OVERVIEW' },
    { id: 'system', label: '02 / SYSTEM CORE' },
    { id: 'ai-engine', label: '03 / AI TELEMETRY' },
    { id: 'architecture', label: '04 / ARCHITECTURE' },
    { id: 'workflow', label: '05 / WORKFLOW' },
  ];

  return (
    <section
      id="crlabs-section"
      className="relative w-full bg-black text-[#F5F5F5] py-28 sm:py-40 px-6 sm:px-12 md:px-20 max-w-7xl mx-auto"
    >
      {/* ============================================================= */}
      {/* 01: CRLABS AI VENTURE REVEAL                                  */}
      {/* ============================================================= */}
      <div className="border-t border-white/10 pt-20 mb-32 sm:mb-44">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-3 text-[11px] font-mono-tech uppercase tracking-[0.25em] text-neutral-400">
            <span>FOUNDER / CRLABS AI</span>
            <span className="text-neutral-700">/</span>
            <span>2026</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-white uppercase">
                CRLABS
              </h2>
            </div>
            <div className="lg:col-span-5 pb-1 space-y-3">
              <p className="text-base sm:text-lg font-sans-editorial text-neutral-300 font-normal leading-relaxed">
                {crlabsData.positioning}
              </p>
              <div className="text-xs font-mono-tech uppercase tracking-widest text-neutral-400">
                {crlabsData.role}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ============================================================= */}
      {/* 02: AKESIS FLAGSHIP PRODUCT REVEAL                            */}
      {/* ============================================================= */}
      <div className="space-y-14">
        {/* Editorial Product Statement */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-5 max-w-4xl"
        >
          <div className="flex items-center gap-3 text-[10px] font-mono-tech uppercase tracking-[0.3em] text-neutral-400">
            <span>01 / CRLABS AI</span>
            <span className="h-px w-8 bg-white/10" />
            <span>FLAGSHIP PRODUCT</span>
          </div>

          <h3 className="text-5xl sm:text-7xl md:text-8xl font-heading font-black tracking-tight text-white uppercase">
            {akesisData.name}
          </h3>

          <p className="text-xl sm:text-2xl md:text-3xl font-sans-editorial text-neutral-200 font-normal leading-snug">
            {akesisData.description}
          </p>

          <p className="text-sm sm:text-base font-sans-editorial text-neutral-400 max-w-2xl leading-relaxed">
            {akesisData.solution}
          </p>
        </motion.div>

        {/* DOMINANT PRODUCT VISUAL: The Living Product Interface */}
        <motion.div
          ref={cardRef}
          onMouseMove={handleCardMouseMove}
          onMouseEnter={() => setCursorMode('explore', 'EXPLORE')}
          onMouseLeave={handleCardMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative w-full rounded-2xl border border-white/10 bg-[#060609] overflow-hidden shadow-2xl transition-all duration-300"
        >
          {/* Subtle Dynamic Sheen Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] via-transparent to-white/[0.04] pointer-events-none" />

          {/* Product Window Header */}
          <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/5 bg-[#09090d]/80">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
              </div>
              <span className="text-xs font-mono-tech tracking-wider text-neutral-300 uppercase">
                AKESIS // ORCHESTRATION CONSOLE
              </span>
            </div>

            <button
              onClick={() => {
                playClick();
                setShowImmersiveDeepDive(true);
              }}
              onMouseEnter={() => {
                playHover();
                setCursorMode('pointer', 'DEEP DIVE');
              }}
              onMouseLeave={resetCursor}
              className="text-xs font-mono-tech uppercase tracking-widest text-neutral-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>EXPLORE THE SYSTEM</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Living Interactive System Environment */}
          <div className="p-6 sm:p-12 space-y-10">
            {/* Top Interactive Incident Status Box */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 rounded-xl border border-white/5 bg-black/70">
              <div className="flex items-center gap-4">
                {pipelinePhase === 'idle' && (
                  <div className="p-3 rounded-lg bg-red-950/30 border border-red-500/30 text-red-400">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                )}
                {pipelinePhase !== 'idle' && pipelinePhase !== 'verified' && (
                  <div className="p-3 rounded-lg bg-white/5 border border-white/20 text-white animate-spin">
                    <Workflow className="w-6 h-6" />
                  </div>
                )}
                {pipelinePhase === 'verified' && (
                  <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                )}

                <div className="space-y-1">
                  <div className="text-xs font-mono-tech uppercase tracking-widest text-neutral-400">
                    {pipelinePhase === 'idle' && 'DEPLOYMENT FAILED // BUILD #1842'}
                    {pipelinePhase === 'detecting' && 'DETECTING // INGESTING LOG TRACES'}
                    {pipelinePhase === 'analyzing' && 'ANALYZING // NEURAL TELEMETRY CLASSIFIER'}
                    {pipelinePhase === 'decision' && 'DECISION // SYNTHESIZING MIGRATION PATCH'}
                    {pipelinePhase === 'action' && 'ACTION // SANDBOX CONTAINER VALIDATION'}
                    {pipelinePhase === 'verified' && 'SYSTEM RESTORED // ALL CHECKS VERIFIED'}
                  </div>
                  <div className="text-sm sm:text-base font-sans-editorial text-neutral-200">
                    {pipelinePhase === 'idle' &&
                      'Pipeline halted: Schema migration mismatch in authentication service'}
                    {pipelinePhase === 'detecting' &&
                      'Parsing runtime logs, commit diffs, and container stdout/stderr streams'}
                    {pipelinePhase === 'analyzing' &&
                      'Neural model isolated dependency collision between alembic and postgres driver'}
                    {pipelinePhase === 'decision' &&
                      'Synthesized configuration patch and automated migration assertion'}
                    {pipelinePhase === 'action' &&
                      'Executing test suite inside isolated Docker container sandbox'}
                    {pipelinePhase === 'verified' &&
                      'Test suite passed (48/48). Deployment gate cleared for production release.'}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="shrink-0">
                {pipelinePhase === 'idle' && (
                  <button
                    onClick={runDiagnosticSimulation}
                    onMouseEnter={() => {
                      playHover();
                      setCursorMode('pointer', 'DIAGNOSE');
                    }}
                    onMouseLeave={resetCursor}
                    className="w-full md:w-auto px-6 py-3 rounded-xl bg-white text-black font-mono-tech text-xs font-bold uppercase tracking-wider hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <Play className="w-3.5 h-3.5 fill-black" />
                    <span>RUN AUTO-DIAGNOSTIC</span>
                  </button>
                )}

                {pipelinePhase !== 'idle' && pipelinePhase !== 'verified' && (
                  <div className="px-4 py-2.5 rounded-lg border border-white/10 bg-black/40 text-xs font-mono-tech text-neutral-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                    <span>RESOLVING PIPELINE...</span>
                  </div>
                )}

                {pipelinePhase === 'verified' && (
                  <button
                    onClick={resetDiagnosticSimulation}
                    onMouseEnter={() => {
                      playHover();
                      setCursorMode('pointer', 'RESET');
                    }}
                    onMouseLeave={resetCursor}
                    className="w-full md:w-auto px-5 py-2.5 rounded-lg border border-white/20 text-neutral-300 hover:text-white font-mono-tech text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>RESET DEMO</span>
                  </button>
                )}
              </div>
            </div>

            {/* Living Pipeline Stream Visualization */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {pipelineStages.map((stage, idx) => {
                const isActive = pipelinePhase === stage.key;
                const isCompleted =
                  pipelinePhase === 'verified' ||
                  (pipelinePhase === 'analyzing' && idx === 0) ||
                  (pipelinePhase === 'decision' && idx <= 1) ||
                  (pipelinePhase === 'action' && idx <= 2);

                return (
                  <div
                    key={stage.key}
                    className={`p-4 rounded-xl border transition-all duration-300 space-y-2 ${
                      isActive
                        ? 'bg-neutral-900 border-white/40 text-white shadow-lg'
                        : isCompleted
                        ? 'bg-neutral-950/80 border-white/15 text-neutral-300'
                        : 'bg-black/40 border-white/5 text-neutral-600'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase">
                      <span className={isActive || isCompleted ? 'text-white' : 'text-neutral-600'}>
                        {stage.label}
                      </span>
                      {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                    </div>
                    <div className="text-xs font-sans-editorial text-neutral-400 leading-tight">
                      {stage.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Technical Indicator Bar */}
          <div className="px-6 sm:px-8 py-4 border-t border-white/5 bg-[#040407] flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tech text-neutral-400">
            <div className="flex items-center gap-3">
              <span className="text-neutral-300">CORE STACK:</span>
              <span>PYTHON · LLM MODELS · NEURAL NETWORKS · DOCKER · CLOUD CI/CD</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-neutral-300">ACTIVE ENGINEERING</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ============================================================= */}
      {/* 03: FULL-SCREEN IMMERSIVE DEEP DIVE LAYER                     */}
      {/* ============================================================= */}
      <AnimatePresence>
        {showImmersiveDeepDive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black text-[#F5F5F5] overflow-y-auto flex flex-col justify-between p-6 sm:p-12 md:p-16"
          >
            {/* Top Navigation Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono-tech tracking-[0.3em] uppercase text-neutral-400">
                  CRLABS AI
                </span>
                <span className="text-neutral-700">/</span>
                <h4 className="text-lg sm:text-xl font-heading font-bold text-white uppercase tracking-tight">
                  AKESIS DEEP DIVE
                </h4>
              </div>

              <button
                onClick={() => {
                  playClick();
                  setShowImmersiveDeepDive(false);
                }}
                onMouseEnter={() => {
                  playHover();
                  setCursorMode('pointer', 'CLOSE');
                }}
                onMouseLeave={resetCursor}
                className="p-2.5 rounded-full border border-white/10 text-neutral-400 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
                title="Close Deep Dive"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Full-Screen Layout */}
            <div className="my-auto py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto w-full items-start">
              {/* Left Index Nav (3 cols) */}
              <div className="lg:col-span-4 space-y-2">
                <span className="text-[10px] font-mono-tech uppercase tracking-[0.25em] text-neutral-500 mb-4 block">
                  TECHNICAL INDEX
                </span>
                {deepDiveTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      playClick();
                      setActiveDeepDiveTab(tab.id);
                    }}
                    onMouseEnter={() => {
                      playHover();
                      setCursorMode('pointer', tab.id);
                    }}
                    onMouseLeave={resetCursor}
                    className={`w-full text-left px-4 py-3 rounded-lg font-mono-tech text-xs tracking-wider uppercase transition-all cursor-pointer flex items-center justify-between ${
                      activeDeepDiveTab === tab.id
                        ? 'bg-white text-black font-semibold'
                        : 'text-neutral-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span>→</span>
                  </button>
                ))}
              </div>

              {/* Right Technical Chamber (8 cols) */}
              <div className="lg:col-span-8">
                {activeDeepDiveTab === 'overview' && (
                  <div className="space-y-6">
                    <span className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-neutral-400">
                      01 / PRODUCT OVERVIEW
                    </span>
                    <h5 className="text-3xl sm:text-4xl font-heading font-bold text-white uppercase leading-tight">
                      Automating the path from failure to resolution.
                    </h5>
                    <p className="text-base sm:text-lg font-sans-editorial text-neutral-300 leading-relaxed">
                      {akesisData.description}
                    </p>
                    <div className="pt-4 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {akesisData.features?.map((feat, i) => (
                        <div
                          key={i}
                          className="p-4 rounded-xl border border-white/5 bg-neutral-950 text-xs font-sans-editorial text-neutral-300 flex items-start gap-3"
                        >
                          <CheckCircle2 className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeDeepDiveTab === 'system' && (
                  <div className="space-y-6">
                    <span className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-neutral-400">
                      02 / SYSTEM ARCHITECTURE
                    </span>
                    <h5 className="text-3xl sm:text-4xl font-heading font-bold text-white uppercase leading-tight">
                      Modular Event-Driven Execution
                    </h5>
                    <p className="text-base font-sans-editorial text-neutral-300 leading-relaxed">
                      Akesis operates across an event-driven architecture connecting repository webhooks with sandboxed container workers and verification routines.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="p-5 rounded-xl border border-white/5 bg-neutral-950 space-y-2">
                        <Terminal className="w-5 h-5 text-neutral-300" />
                        <div className="text-sm font-semibold text-white">Event Dispatcher</div>
                        <p className="text-xs text-neutral-400">
                          Intercepts CI/CD pipeline breaks and routes runtime telemetry to diagnostic workers.
                        </p>
                      </div>
                      <div className="p-5 rounded-xl border border-white/5 bg-neutral-950 space-y-2">
                        <ShieldCheck className="w-5 h-5 text-neutral-300" />
                        <div className="text-sm font-semibold text-white">Sandbox Isolation</div>
                        <p className="text-xs text-neutral-400">
                          Executes fixes inside ephemeral container sandboxes to guarantee release integrity.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeDeepDiveTab === 'ai-engine' && (
                  <div className="space-y-6">
                    <span className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-neutral-400">
                      03 / AI TELEMETRY ENGINE
                    </span>
                    <h5 className="text-3xl sm:text-4xl font-heading font-bold text-white uppercase leading-tight">
                      Neural Pattern Recognition & Diagnostics
                    </h5>
                    <p className="text-base font-sans-editorial text-neutral-300 leading-relaxed">
                      Build failure logs are classified contextualizing root causes rather than raw string matching.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="p-5 rounded-xl border border-white/5 bg-neutral-950 space-y-2">
                        <Cpu className="w-5 h-5 text-neutral-300" />
                        <div className="text-sm font-semibold text-white">Log Embeddings</div>
                        <p className="text-xs text-neutral-400">
                          Vectorized representation of stack traces across historical failure patterns.
                        </p>
                      </div>
                      <div className="p-5 rounded-xl border border-white/5 bg-neutral-950 space-y-2">
                        <Sparkles className="w-5 h-5 text-neutral-300" />
                        <div className="text-sm font-semibold text-white">Synthesis Engine</div>
                        <p className="text-xs text-neutral-400">
                          Generates patch assertions and configuration adjustments for automated remediation.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeDeepDiveTab === 'architecture' && (
                  <div className="space-y-6">
                    <span className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-neutral-400">
                      04 / TECH & INFRASTRUCTURE
                    </span>
                    <h5 className="text-3xl sm:text-4xl font-heading font-bold text-white uppercase leading-tight">
                      Built for Modern Cloud CI/CD
                    </h5>
                    <p className="text-base font-sans-editorial text-neutral-300 leading-relaxed">
                      Containerized Python runtime optimized for low-latency log inspection and automated release clearing.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {akesisData.technologies?.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 rounded-lg bg-neutral-950 border border-white/10 text-xs font-mono-tech text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeDeepDiveTab === 'workflow' && (
                  <div className="space-y-6">
                    <span className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-neutral-400">
                      05 / OPERATIONAL WORKFLOW
                    </span>
                    <h5 className="text-3xl sm:text-4xl font-heading font-bold text-white uppercase leading-tight">
                      Zero Friction Release Cycles
                    </h5>
                    <p className="text-base font-sans-editorial text-neutral-300 leading-relaxed">
                      From webhook event trigger to patch generation and test verification, the entire workflow operates as a continuous delivery feedback loop.
                    </p>
                    <div className="p-5 rounded-xl border border-white/5 bg-neutral-950 space-y-2">
                      <Zap className="w-5 h-5 text-neutral-300" />
                      <div className="text-sm font-semibold text-white">Vision</div>
                      <p className="text-xs text-neutral-400 italic">
                        "{akesisData.vision}"
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Marker */}
            <div className="border-t border-white/10 pt-6 flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-widest text-neutral-500">
              <span>FOUNDER — CHOLAN KINNERA</span>
              <span>CRLABS AI // ALL RIGHTS RESERVED</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
