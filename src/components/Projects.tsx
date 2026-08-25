'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  title: string;
  subtitle: string;
  category: string;
  description: string;
  bullets: string[];
  tags: string[];
  link: string;
  linkText: string;
  colSpan: string;
  accentGradient: string;
  badgeStyle: string;
}

const PROJECTS: Project[] = [
  {
    title: 'SparkAI-50M-A100',
    subtitle: 'Hybrid Mamba-Transformer LLM',
    category: 'LLM Architecture & Training',
    description:
      'Designed and trained a 50M-parameter LM from scratch using a hybrid Mamba-2 + GQA architecture on a single NVIDIA A100 80GB GPU, implementing tokenization, training, checkpointing, and evaluation.',
    bullets: [
      'Pretrained 50M-parameter language model from scratch',
      'Hybrid Mamba-2 state-space model + Grouped Query Attention (GQA)',
      'Single NVIDIA A100 80GB GPU execution',
    ],
    tags: ['Mamba-2', 'GQA', 'PyTorch', 'NVIDIA A100', 'Pretraining'],
    link: 'https://huggingface.co/vedantjadhav701/SparkAI-50M-Instruct',
    linkText: 'Hugging Face',
    colSpan: 'md:col-span-7',
    accentGradient: 'from-cyan-500/25 via-indigo-500/15 to-transparent',
    badgeStyle: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
  },
  {
    title: 'Vidya Educational LLM',
    subtitle: 'Multilingual Educational AI',
    category: 'SLM Fine-Tuning & Evaluation',
    description:
      'Developed a 1.7B-parameter multilingual Educational LLM fine-tuned for NCERT Science and Mathematics across 11 Indian languages, achieving 93.3% aggregate accuracy on a custom 64-question, 8-script evaluation suite.',
    bullets: [
      '1.7B parameters fine-tuned for NCERT Science & Math',
      'Supports 11 Indian languages across 8 scripts',
      '93.3% aggregate accuracy on custom evaluation suite',
    ],
    tags: ['1.7B SLM', 'Multilingual', 'NCERT', 'Hugging Face Spaces'],
    link: 'https://vidya-edu.vercel.app/',
    linkText: 'Live Demo',
    colSpan: 'md:col-span-5',
    accentGradient: 'from-emerald-500/25 via-teal-500/15 to-transparent',
    badgeStyle: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
  },
  {
    title: 'WinFix OmniAgent',
    subtitle: 'Agentic Windows Diagnostics',
    category: 'Agentic AI & Diagnostics',
    description:
      'Built an evidence-driven agentic troubleshooting system with planner–specialist TaskGraph execution, domain-specific diagnostic agents, safety-gated tool execution, and a real-time Gradio control console.',
    bullets: [
      'Planner–Specialist TaskGraph multi-agent execution',
      'Safety-gated system tool execution',
      'Real-time Gradio diagnostic control console',
    ],
    tags: ['LangGraph', 'Agentic AI', 'TaskGraph', 'Gradio'],
    link: 'https://github.com/VedantJadhav701',
    linkText: 'GitHub Repo',
    colSpan: 'md:col-span-5',
    accentGradient: 'from-purple-500/25 via-fuchsia-500/15 to-transparent',
    badgeStyle: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
  },
  {
    title: 'AutoStack AI',
    subtitle: 'Autonomous ML Lifecycle Platform',
    category: 'AutoML & Model Serving',
    description:
      'Built a production-first AutoML platform that transforms raw CSV data into optimized models and low-latency REST APIs in under 60 seconds, automating profiling, feature engineering, tuning, and deployment.',
    bullets: [
      'Transforms raw CSV into REST APIs in under 60 seconds',
      'Parallel optimization over Gradient Boosted Trees & Stacking Regressors',
      'SHAP-based explainability, sub-10ms inference, drift monitoring',
    ],
    tags: ['AutoML', 'SHAP', 'Sub-10ms', 'FastAPI', 'Drift Monitoring'],
    link: 'https://autostack-ai.vercel.app/',
    linkText: 'Live Demo',
    colSpan: 'md:col-span-7',
    accentGradient: 'from-amber-500/25 via-orange-500/15 to-transparent',
    badgeStyle: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
  },
  {
    title: 'TinyVLM',
    subtitle: 'Lightweight Vision Language Model',
    category: 'Multimodal AI',
    description:
      'Built a lightweight VLM integrating a vision encoder with a compact LM for image captioning and visual question answering, implementing feature projection, cross-modal alignment, and instruction-following generation.',
    bullets: [
      'Vision encoder integrated with compact LM',
      'Cross-modal alignment & feature projection',
      'Instruction-following image captioning & VQA',
    ],
    tags: ['VLM', 'PyTorch', 'Cross-Modal Alignment', 'Image Captioning'],
    link: 'https://github.com/VedantJadhav701/TinyVLM',
    linkText: 'GitHub Repo',
    colSpan: 'md:col-span-12',
    accentGradient: 'from-blue-500/25 via-indigo-500/15 to-transparent',
    badgeStyle: 'bg-blue-500/10 text-blue-300 border-blue-500/30',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#060810] py-20 md:py-28 relative z-10 border-t border-indigo-500/20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full" />
              <span className="text-xs text-cyan-400 font-semibold uppercase tracking-[0.3em] font-mono">
                SELECTED WORK
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-normal tracking-tight text-white">
              Featured <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent italic font-display">projects</span>
            </h2>
            <p className="text-sm md:text-base text-slate-400 mt-3 max-w-lg leading-relaxed">
              A selection of AI systems, language models, and autonomous frameworks built from concept to production.
            </p>
          </div>

          <a
            href="https://github.com/VedantJadhav701"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-full border border-indigo-500/30 bg-[#0f172a]/80 backdrop-blur-md text-xs font-semibold text-white hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(56,189,248,0.3)] hover:scale-105 transition-all group"
          >
            <span>View GitHub Repos</span>
            <span className="text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </a>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: index * 0.1, ease: 'easeOut' }}
              className={`${project.colSpan} group relative rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800 p-7 md:p-9 hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(56,189,248,0.2)] transition-all duration-300 flex flex-col justify-between overflow-hidden`}
            >
              {/* Background Accent Gradient */}
              <div
                className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${project.accentGradient} blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none -z-0`}
              />

              <div className="relative z-10">
                {/* Top Label & Category */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className={`text-[11px] font-mono font-semibold uppercase tracking-wider px-3 py-1 rounded-full border ${project.badgeStyle}`}>
                    {project.category}
                  </span>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-300 font-mono transition-colors"
                  >
                    <span>{project.linkText}</span>
                    <span className="text-[10px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                </div>

                {/* Project Titles */}
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1 group-hover:text-cyan-200 transition-colors">
                  {project.title}
                </h3>
                <h4 className="text-sm font-display italic text-indigo-300 mb-4">
                  {project.subtitle}
                </h4>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-2 mb-6 text-xs text-slate-300 font-mono">
                  {project.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-cyan-400 font-bold">&bull;</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags & Action Footer */}
              <div className="relative z-10 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono text-cyan-200 px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-700/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center gap-1.5 text-xs font-semibold text-white px-4 py-1.5 rounded-full bg-indigo-600/30 border border-indigo-500/40 hover:bg-cyan-500 hover:text-gray-900 transition-all shadow-md"
                >
                  <span>View — <span className="font-display italic">{project.title}</span></span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
