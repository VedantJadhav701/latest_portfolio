// All copy and links live here. Facts come from the resume, the project
// repositories and the Zenodo records.

export const SITE_URL = 'https://vedantjadhav-ai.vercel.app';
export const EMAIL = 'vedantjadhav1414@gmail.com';

export const LINKS = {
  github: 'https://github.com/VedantJadhav701',
  huggingface: 'https://huggingface.co/vedantjadhav701',
  linkedin: 'https://linkedin.com/in/vedantjadhav-ai',
  x: 'https://x.com/vedant__701',
  instagram: 'https://www.instagram.com/vedanttech.ai',
  orcid: 'https://orcid.org/0009-0002-6784-9511',
};

export const NAV = [
  { label: 'Work', href: '/#work' },
  { label: 'Writing', href: '/#writing' },
  { label: 'Research', href: '/#research' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Awards', href: '/#awards' },
];

export const PRECISIONS = [
  { bits: 16, note: 'Full detail. The weights of an 8B model take 16 GB.' },
  { bits: 8, note: '256 colours, and it is hard to tell. The same weights take 8 GB.' },
  { bits: 4, note: '16 colours. The weights drop to 4 GB, which many laptops can hold.' },
  { bits: 2, note: '4 colours. The weights take 2 GB, and fine detail starts to go.' },
  { bits: 1, note: '2 colours. At 1.15 GB, an 8B model runs on a Moto G54 phone at about 18.5 tokens per second.' },
] as const;

// Moto G54, from the Edge AI repository.
export const PHONE_RUNS = [
  { model: 'SmolLM2 360M', size: '270 MB, 4-bit', value: 28.8, label: '28.8' },
  { model: 'Bonsai 4B', size: '0.57 GB, 1-bit', value: 20, label: '~20' },
  { model: 'Bonsai 8B', size: '1.15 GB, 1-bit', value: 18.5, label: '~18.5' },
];

// Classes per crop, from the AgriEdge accuracy report. Adds up to 103.
export const CROPS: [string, number][] = [
  ['Rice', 14], ['Citrus', 11], ['Tomato', 10], ['Cucumber', 8], ['Jamun', 6], ['Tea', 6],
  ['Black gram', 5], ['Chilli', 5], ['Coconut', 5], ['Coffee', 5], ['Papaya', 5],
  ['Betel leaf', 4], ['Guava', 4], ['Maize', 4], ['Onion', 4], ['Sunflower', 4], ['Banana', 3],
];

// layer_types from the SparkAI-50M-Instruct config.
export const SPARK_LAYERS = Array.from({ length: 12 }, (_, i) => (i % 6 === 0 ? 'attention' : 'mamba'));

// Qwen2.5-1.5B Q4_0 on a Moto G54, 2 threads, from bench/results in the engine's repository.
// llama.cpp's memory is with its default settings (mmap and repacking).
export const ENGINE_MEMORY = [
  { model: 'My engine', value: 95, label: '95 MB' },
  { model: 'llama.cpp', value: 1031, label: '1,031 MB' },
];
export const ENGINE_SPEED = [
  { model: 'My engine', value: 10.17, label: '10.2' },
  { model: 'llama.cpp', value: 10.33, label: '10.3' },
];

export const IN_DEVELOPMENT: { name: string; text: string; href: string }[] = [
  {
    name: 'Maya',
    text: 'A voice assistant for Windows. Talk to her and she opens apps, types for you, reads your screen and takes meeting notes. Speech, voice and language model all run on a laptop with a 4 GB GPU.',
    href: 'https://github.com/VedantJadhav701/maya-desktop-assistant',
  },
];

export const MORE_WORK = [
  { name: 'Research Jarvis', text: 'Watches arXiv, searches your own papers and answers with citations.', href: 'https://github.com/VedantJadhav701/Research-Jarvis' },
  { name: 'Vidya', text: 'A 1.7B model tuned for NCERT science and maths in 11 Indian languages.', href: 'https://huggingface.co/vedantjadhav701/edu-qwen-1.7b-merged' },
  { name: 'WinFix OmniAgent', text: 'Agents that diagnose Windows problems, with a safety check before each tool runs.', href: 'https://github.com/VedantJadhav701/winfix-omniagent' },
  { name: 'TinyVLM', text: 'A small vision language model for captioning and visual questions.', href: 'https://github.com/VedantJadhav701/TinyVLM' },
  { name: 'Demand Intelligence', text: 'Forecasts demand from past sales and explains the trend.', href: 'https://demand-ai.vercel.app/' },
];

export const PAPERS: { title: string; note: string; href?: string; linkLabel?: string }[] = [
  {
    title: 'Ensemble and Hybrid ML Approaches for Renewable Energy Forecasting',
    note: 'Accepted, Sigma Journal of Engineering and Natural Sciences. The conference paper won Best Paper at ICCTVB-25.',
    href: 'https://doi.org/10.5281/zenodo.20040403',
    linkLabel: 'Read the conference paper',
  },
  {
    title: 'TelecomAI: Domain-Specific Small Language Models for 4G/5G Knowledge and RAN Troubleshooting',
    note: 'Accepted, NCCT 2026.',
  },
  {
    title: 'PhysicalMamba: State Space Models for Physical Planning and Robotic Task Execution',
    note: 'Preprint, 2026.',
    href: 'https://doi.org/10.5281/zenodo.20807261',
  },
  {
    title: 'RecursiveMAS: A Recursive Multi-Agent Latent Coordination Framework for Embodied Task Optimization',
    note: 'Preprint, 2026.',
    href: 'https://doi.org/10.5281/zenodo.20097645',
  },
  {
    title: 'Patch-MLP-TS: A Channel-Independent, Attention-Free Architecture for Long-Term Time Series Forecasting',
    note: 'Preprint, 2026.',
    href: 'https://doi.org/10.5281/zenodo.23047307',
  },
  {
    title: 'Finance-Aware Knowledge Distillation on Consumer Hardware',
    note: 'Preprint, 2026.',
    href: 'https://doi.org/10.5281/zenodo.19943872',
  },
  {
    title: 'Small Language Models for Clinical Reasoning and Medical Decision Alignment',
    note: 'Under review.',
  },
];

export const EXPERIENCE = [
  {
    org: 'Tech Mahindra, Makers Lab',
    role: 'AI Engineer Intern',
    period: 'June 2026 to December 2026',
    points: [
      'Worked on the core team for Indus Terra, a 30-billion-parameter multilingual model for education. I tested it, evaluated it and helped improve it.',
      'Built a customer-service chatbot for a telecom company in Indonesia by LoRA fine-tuning Qwen3-4B on about 320,000 conversations.',
      'Built IndusCraft, an add-on model that adapts Indus Terra to specific uses without retraining the full model.',
      'Built RAG and agent workflows, and evaluated NVIDIA Nemotron 3.5 under limited compute.',
    ],
  },
  {
    org: 'DPulseAI',
    role: 'AI Engineer Intern',
    period: 'October 2025 to April 2026',
    points: [
      'Built the vision system that helps an autonomous cleaning robot in Australia recognise the objects around it.',
      'Built document search for a district government office (Zilla Parishad), so staff can question large collections in plain language.',
      'Raised a RAG system’s retrieval accuracy by 35% and cut its response time by 45%.',
      'Compressed models for edge hardware, and set up a Docker and GitHub Actions pipeline that ships updates in under 10 minutes.',
    ],
  },
  {
    org: 'Pimpri Chinchwad University',
    role: 'B.Tech in AI and ML',
    period: '2023 to 2027',
    points: ['CGPA 8.10.'],
  },
];

export const SKILLS = [
  ['Languages', 'Python, C/C++, TypeScript, Kotlin'],
  ['Models', 'Pretraining, LoRA and QLoRA, RAG, agents, VLMs, Transformers, Mamba-2, GQA, YOLOv8'],
  ['Inference and edge', 'ROCm, KV-cache analysis, ONNX Runtime, llama.cpp, GGUF quantisation, model compression'],
  ['Frameworks', 'PyTorch, TensorFlow, Hugging Face Transformers, LangChain, LangGraph, Ollama, MCP'],
  ['Backend and MLOps', 'FastAPI, Docker, MLflow, GitHub Actions, model serving, drift monitoring'],
  ['Data and retrieval', 'Qdrant, ChromaDB, FAISS, PostgreSQL, MongoDB, Pandas, NumPy'],
];

export const AWARDS = [
  { place: '1st place', event: 'Code4Society Hackathon 2026' },
  { place: '1st place', event: 'CodeApex 24-hour Hackathon, VIT' },
  { place: 'Best Research Paper', event: 'ICCTVB-25, Sanjay Ghodawat University' },
  { place: '3rd place', event: 'National DevCraft Hackathon, IIT Indore' },
  { place: '3rd place', event: 'National AI Hackathon, IIT Indore' },
];

export const PHOTOS = [
  { src: '/photos/best-paper-certificate.webp', width: 1400, height: 788, caption: 'The Best Research Paper trophy and certificate from ICCTVB-25, December 2025' },
  { src: '/photos/devcraft-2025.webp', width: 1280, height: 960, caption: 'Recognised at university for 3rd place at DevCraft, IIT Indore, March 2025' },
  { src: '/photos/prize-cheque.webp', width: 1280, height: 960, caption: 'With my team and a ₹10,000 prize cheque' },
  { src: '/photos/outside-pcu.webp', width: 900, height: 1600, caption: 'With the best paper award outside Pimpri Chinchwad University' },
];
