'use client';

import React from 'react';
import { motion } from 'framer-motion';

const EXPERIENCES = [
  {
    role: 'AI Engineer Intern',
    company: 'Tech Mahindra',
    location: 'Pune, Maharashtra',
    period: 'Jun. 2026 – Present',
    highlights: [
      'Led the AI team as a Young AI Engineer on the development of Indus, contributing to model experimentation, evaluation, AI system design, and technical implementation.',
      'Worked on DSLMs, VLMs, and Generative AI systems, building pipelines spanning data prep, retrieval, inference, evaluation, and deployment; worked with NVIDIA Nemotron 3.5 for LLM experimentation under practical compute constraints.',
      'Designed and implemented RAG, semantic retrieval, and agentic AI workflows using Python, PyTorch, Hugging Face, LangGraph, FastAPI, and Ollama.',
    ],
    tech: ['Indus LLM', 'NVIDIA Nemotron 3.5', 'DSLMs', 'VLMs', 'LangGraph', 'PyTorch', 'FastAPI'],
    type: 'Industry Experience',
    badgeStyle: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
  },
  {
    role: 'AI Engineer Intern',
    company: 'DPulseAI Pvt. Ltd.',
    location: 'Pune, Maharashtra',
    period: 'Oct. 2025 – Apr. 2026',
    highlights: [
      'Built production Generative AI and RAG systems, improving retrieval accuracy by 35% and reducing latency by 45% through hybrid chunking and reranking strategies.',
      'Architected Dockerized LLM inference pipelines with CI/CD and canary deployments, cutting deployment time to under 10 minutes using GitHub Actions and Docker Registry.',
      'Implemented KV-cache quantization and post-deployment drift monitoring, reducing inference memory requirements and improving LLM serving efficiency on consumer-grade hardware.',
    ],
    tech: ['RAG Systems', 'Hybrid Chunking', 'Docker', 'CI/CD Canary', 'KV-Cache Quantization', 'GitHub Actions'],
    type: 'Industry Experience',
    badgeStyle: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
  },
  {
    role: 'B.Tech. in AI & Machine Learning',
    company: 'Pimpri Chinchwad University',
    location: 'Pune, Maharashtra',
    period: '2023 – 2027',
    highlights: [
      'Specializing in Artificial Intelligence and Machine Learning with an aggregate CGPA of 8.10 / 10.0.',
      'Active researcher in State Space Models (Mamba-2), Agentic AI, and Small Language Models (SLMs).',
    ],
    tech: ['8.10 CGPA', 'AI & ML Major', 'Published Researcher', 'Hackathon Champion'],
    type: 'Academic Education',
    badgeStyle: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-[#060810] py-20 md:py-28 relative z-10 border-t border-indigo-500/20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full" />
            <span className="text-xs text-cyan-400 font-semibold uppercase tracking-[0.3em] font-mono">
              CAREER &amp; EDUCATION
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-normal tracking-tight text-white">
            Work <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent italic font-display">experience</span>
          </h2>
        </motion.div>

        {/* Timeline Stack */}
        <div className="space-y-6 md:space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.company + exp.role}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: idx * 0.12, ease: 'easeOut' }}
              className="group rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800 p-7 md:p-9 hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(56,189,248,0.2)] transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-[11px] font-mono font-semibold uppercase tracking-wider px-3 py-0.5 rounded-full border ${exp.badgeStyle}`}>
                      {exp.type}
                    </span>
                    <span className="text-xs text-cyan-300 font-mono font-semibold">{exp.period}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2 flex-wrap">
                    <span>{exp.company}</span>
                    <span className="text-sm font-display italic text-indigo-300">&bull; {exp.role}</span>
                  </h3>
                </div>

                <div className="text-xs text-slate-400 font-mono flex items-center gap-1.5 self-start md:self-auto">
                  <span>📍</span>
                  <span>{exp.location}</span>
                </div>
              </div>

              {/* Bullet points */}
              <ul className="space-y-3 mb-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {exp.highlights.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-cyan-400 font-bold mt-0.5">&rarr;</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies / Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono text-cyan-200 px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-700/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
