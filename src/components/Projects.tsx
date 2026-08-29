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
  githubLink?: string;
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
    accentGradient: 'from-[#e8935a]/25 via-[#63bfa3]/12 to-transparent',
    badgeStyle: 'bg-[#e8935a]/10 text-[#f0ad7a] border-[#e8935a]/30',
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
    accentGradient: 'from-[#63bfa3]/25 via-[#8fd6be]/12 to-transparent',
    badgeStyle: 'bg-[#63bfa3]/10 text-[#8fd6be] border-[#63bfa3]/30',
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
    accentGradient: 'from-[#d9b26b]/25 via-[#e8935a]/10 to-transparent',
    badgeStyle: 'bg-[#d9b26b]/10 text-[#d9b26b] border-[#d9b26b]/30',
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
    accentGradient: 'from-[#f0ad7a]/25 via-[#d9b26b]/12 to-transparent',
    badgeStyle: 'bg-[#f0ad7a]/10 text-[#f0ad7a] border-[#f0ad7a]/30',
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
    colSpan: 'md:col-span-6',
    accentGradient: 'from-[#8fd6be]/25 via-[#63bfa3]/12 to-transparent',
    badgeStyle: 'bg-[#8fd6be]/10 text-[#8fd6be] border-[#8fd6be]/30',
  },
  {
    title: 'AI Demand Intelligence Platform',
    subtitle: 'Business Intelligence & Forecasting',
    category: 'ML & Demand Intelligence',
    description:
      'An end-to-end demand forecasting and business intelligence platform that turns historical sales data into forecasts, demand insights, and actionable business decisions.',
    bullets: [
      'Automated demand analysis & trend/seasonality profiling',
      'Time-series forecasting with production-oriented ML pipeline',
      'Business-oriented demand intelligence console with FastAPI & Streamlit',
    ],
    tags: ['Python', 'Pandas', 'Scikit-learn', 'FastAPI', 'Streamlit', 'MLOps'],
    link: 'https://demand-ai.vercel.app/',
    linkText: 'Live Demo',
    githubLink: 'https://github.com/VedantJadhav701/ai-demand-intelligence-platform',
    colSpan: 'md:col-span-6',
    accentGradient: 'from-[#e8935a]/25 via-[#d9b26b]/12 to-transparent',
    badgeStyle: 'bg-[#e8935a]/10 text-[#f0ad7a] border-[#e8935a]/30',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0b1310] py-20 md:py-28 relative z-10 border-t border-[#e8935a]/15">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-0.5 accent-gradient rounded-full" />
              <span className="text-xs text-[#f0ad7a] font-semibold uppercase tracking-[0.3em] font-mono">
                SELECTED WORK
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-normal tracking-tight text-[#f3f0e8]">
              Featured <span className="accent-gradient-text italic font-display">projects</span>
            </h2>
            <p className="text-sm md:text-base text-[#93a39a] mt-3 max-w-lg leading-relaxed">
              A selection of AI systems, language models, and autonomous frameworks built from concept to production.
            </p>
          </div>

          <a
            href="https://github.com/VedantJadhav701"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#e8935a]/30 bg-[#16211d]/80 backdrop-blur-md text-xs font-semibold text-[#f3f0e8] hover:border-[#e8935a] hover:shadow-[0_0_25px_rgba(232,147,90,0.3)] hover:scale-105 transition-all group"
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
              initial={{ opacity: 0, y: 44, scale: 0.93 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 120, damping: 15, delay: index * 0.08 }}
              className={`${project.colSpan} group relative rounded-3xl bg-[#16211d]/80 backdrop-blur-xl border border-[#24332d] p-7 md:p-9 hover:border-[#e8935a]/50 hover:shadow-[0_0_35px_rgba(232,147,90,0.18)] transition-all duration-300 flex flex-col justify-between overflow-hidden`}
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
                  <div className="flex items-center gap-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#93a39a] hover:text-[#f0ad7a] font-mono transition-colors"
                    >
                      <span>{project.linkText}</span>
                      <span className="text-[10px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </a>
                    {project.githubLink && (
                      <>
                        <span className="text-[#24332d] text-xs">|</span>
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[#93a39a] hover:text-[#f0ad7a] font-mono transition-colors"
                        >
                          <span>GitHub</span>
                          <span className="text-[10px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            ↗
                          </span>
                        </a>
                      </>
                    )}
                  </div>
                </div>

                {/* Project Titles */}
                <h3 className="text-2xl sm:text-3xl font-bold text-[#f3f0e8] mb-1 group-hover:text-[#f0ad7a] transition-colors">
                  {project.title}
                </h3>
                <h4 className="text-sm font-display italic text-[#8fd6be] mb-4">
                  {project.subtitle}
                </h4>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#c9d3ce] leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-2 mb-6 text-xs text-[#c9d3ce] font-mono">
                  {project.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-[#e8935a] font-bold">&bull;</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags & Action Footer */}
              <div className="relative z-10 pt-4 border-t border-[#24332d] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono text-[#8fd6be] px-2.5 py-1 rounded-md bg-[#0e1714] border border-[#24332d]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b1310] px-4 py-1.5 rounded-full bg-[#e8935a] hover:bg-[#f0ad7a] transition-all shadow-md"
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
