import type { ComponentType } from 'react';
import CropLabels from './crop-labels';
import Mi300xRuns from './mi300x-runs';
import TikauRT from './tikaurt';

export type Article = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  dateLabel: string;
  minutes: number;
  /** The before and after numbers shown on the cover. */
  cover: { from: string; to: string; tone: 'leaf' | 'indigo' | 'rose' };
  /** Room for wide tables and diagrams beside the contents list. */
  wide?: boolean;
  contents: [id: string, label: string][];
  Body: ComponentType;
};

export const ARTICLES: Article[] = [
  {
    slug: 'tikaurt',
    title: 'TikauRT: the phone inference engine that does not lose your chat',
    summary: 'An AI chat that works without internet, and carries on with the same words after Android closes the app.',
    date: '2026-12-25',
    dateLabel: '25 December 2026',
    minutes: 16,
    cover: { from: '913 MB', to: '32 MB', tone: 'rose' },
    wide: true,
    contents: [
      ['claims', 'What I can claim'],
      ['ahead', 'Where others are ahead'],
      ['graphs', 'The measurements'],
      ['architecture', 'Architecture'],
      ['techniques', 'The techniques'],
      ['trust', 'How I know it is right'],
      ['limits', 'What is missing'],
      ['setup', 'How I measured'],
      ['results', 'All results'],
    ],
    Body: TikauRT,
  },
  {
    slug: 'better-labels-beat-a-bigger-model',
    title: 'Better labels beat a bigger model: teaching a phone to read crop disease',
    summary: 'My first crop disease classifier was right 40% of the time. I kept the model, fixed the labels, and got to 89%.',
    date: '2026-12-23',
    dateLabel: '23 December 2026',
    minutes: 4,
    cover: { from: '40%', to: '89%', tone: 'leaf' },
    contents: [
      ['split', 'Two small models instead of one big one'],
      ['first-try', 'The first try: 40%'],
      ['labels', 'Fixing the labels'],
      ['quantising', 'Shrinking it for a phone'],
      ['broke', 'What broke along the way'],
      ['limits', 'Where it is still weak'],
      ['links', 'Links'],
    ],
    Body: CropLabels,
  },
  {
    slug: '57-llm-runs-on-an-mi300x',
    title: 'What 57 LLM runs on an AMD MI300X taught me about memory and speed',
    summary: 'I measured six Qwen2.5 models at several precisions. Quantising did not always save memory, and it always cost speed.',
    date: '2026-10-03',
    dateLabel: '3 October 2026',
    minutes: 4,
    cover: { from: '16-bit', to: '4-bit', tone: 'indigo' },
    contents: [
      ['setup', 'What I ran'],
      ['size', 'Parameter count gets you close, not there'],
      ['quantising', 'Quantising was not a free win'],
      ['context', 'Long prompts cost speed before memory'],
      ['tool', 'Turning the runs into a tool'],
      ['limits', 'What this data can’t tell you'],
      ['links', 'Links'],
    ],
    Body: Mi300xRuns,
  },
];
