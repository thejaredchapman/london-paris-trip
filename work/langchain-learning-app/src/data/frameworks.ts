import { Link, Database, Search, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { SectionData, ProjectData } from './langchainContent';
import { langchainModules, projectIdeas as langchainProjects } from './langchainContent';
import { llamaindexModules, llamaindexProjects } from './llamaindexContent';
import { haystackModules, haystackProjects } from './haystackContent';
import { crewaiModules, crewaiProjects } from './crewaiContent';

export interface FrameworkConfig {
  id: string;
  name: string;
  tagline: string;
  icon: LucideIcon;
  color: string;
  gradient: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  accentGlow: string;
  modules: SectionData[];
  projects: ProjectData[];
  strengths: string[];
  bestFor: string[];
  language: string;
  learningCurve: 'Low' | 'Medium' | 'High';
}

export interface ComparisonRow {
  feature: string;
  values: Record<string, string>;
}

export const frameworks: FrameworkConfig[] = [
  {
    id: 'langchain',
    name: 'LangChain',
    tagline: 'The composable LLM application framework',
    icon: Link,
    color: 'emerald',
    gradient: 'from-emerald-500 to-teal-500',
    accentBg: 'bg-emerald-500/20',
    accentBorder: 'border-emerald-500/30',
    accentText: 'text-emerald-400',
    accentGlow: 'shadow-[0_0_20px_rgba(16,185,129,0.15)]',
    modules: langchainModules,
    projects: langchainProjects,
    strengths: [
      'Largest ecosystem with 700+ integrations',
      'LCEL for declarative chain composition',
      'Strong TypeScript + Python support',
      'Excellent documentation and community',
    ],
    bestFor: ['Multi-step LLM pipelines', 'Chatbots with memory', 'RAG applications', 'General-purpose LLM apps'],
    language: 'Python & TypeScript',
    learningCurve: 'Medium',
  },
  {
    id: 'llamaindex',
    name: 'LlamaIndex',
    tagline: 'The data framework for LLM applications',
    icon: Database,
    color: 'purple',
    gradient: 'from-purple-500 to-violet-500',
    accentBg: 'bg-purple-500/20',
    accentBorder: 'border-purple-500/30',
    accentText: 'text-purple-400',
    accentGlow: 'shadow-[0_0_20px_rgba(168,85,247,0.15)]',
    modules: llamaindexModules,
    projects: llamaindexProjects,
    strengths: [
      'Best-in-class data ingestion and indexing',
      'Advanced retrieval strategies (hybrid, recursive)',
      'Strong document loader ecosystem',
      'Optimized for RAG out of the box',
    ],
    bestFor: ['Document Q&A systems', 'Knowledge base search', 'Data-heavy RAG pipelines', 'Enterprise data retrieval'],
    language: 'Python (TS in beta)',
    learningCurve: 'Medium',
  },
  {
    id: 'haystack',
    name: 'Haystack',
    tagline: 'Production-grade NLP pipelines by deepset',
    icon: Search,
    color: 'amber',
    gradient: 'from-amber-500 to-orange-500',
    accentBg: 'bg-amber-500/20',
    accentBorder: 'border-amber-500/30',
    accentText: 'text-amber-400',
    accentGlow: 'shadow-[0_0_20px_rgba(245,158,11,0.15)]',
    modules: haystackModules,
    projects: haystackProjects,
    strengths: [
      'Production-ready with battle-tested pipelines',
      'Clean DAG-based pipeline architecture',
      'Strong search and QA focus',
      'Modular component system',
    ],
    bestFor: ['Enterprise search systems', 'Question answering at scale', 'Production NLP pipelines', 'Document processing'],
    language: 'Python',
    learningCurve: 'Low',
  },
  {
    id: 'crewai',
    name: 'CrewAI',
    tagline: 'Multi-agent orchestration made simple',
    icon: Users,
    color: 'rose',
    gradient: 'from-rose-500 to-pink-500',
    accentBg: 'bg-rose-500/20',
    accentBorder: 'border-rose-500/30',
    accentText: 'text-rose-400',
    accentGlow: 'shadow-[0_0_20px_rgba(244,63,94,0.15)]',
    modules: crewaiModules,
    projects: crewaiProjects,
    strengths: [
      'Intuitive role-based agent design',
      'Built-in task delegation and collaboration',
      'Simple API for complex multi-agent workflows',
      'Growing tool ecosystem',
    ],
    bestFor: ['Multi-agent collaborative tasks', 'Role-based AI workflows', 'Automated research teams', 'Complex task decomposition'],
    language: 'Python',
    learningCurve: 'Low',
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    feature: 'Primary Focus',
    values: { langchain: 'General LLM apps', llamaindex: 'Data & retrieval', haystack: 'Search & QA', crewai: 'Multi-agent' },
  },
  {
    feature: 'TypeScript Support',
    values: { langchain: 'Full support', llamaindex: 'Beta', haystack: 'No', crewai: 'No' },
  },
  {
    feature: 'Agent Support',
    values: { langchain: 'Advanced', llamaindex: 'Basic', haystack: 'Basic', crewai: 'Core feature' },
  },
  {
    feature: 'RAG Support',
    values: { langchain: 'Good', llamaindex: 'Excellent', haystack: 'Good', crewai: 'Via tools' },
  },
  {
    feature: 'Streaming',
    values: { langchain: 'Built-in', llamaindex: 'Supported', haystack: 'Supported', crewai: 'Limited' },
  },
  {
    feature: 'Memory',
    values: { langchain: 'Multiple types', llamaindex: 'Chat memory', haystack: 'Custom', crewai: 'Shared memory' },
  },
  {
    feature: 'Community Size',
    values: { langchain: 'Very large', llamaindex: 'Large', haystack: 'Medium', crewai: 'Growing fast' },
  },
  {
    feature: 'Observability',
    values: { langchain: 'LangSmith', llamaindex: 'LlamaTrace', haystack: 'Pipeline logs', crewai: 'Basic logging' },
  },
];

export function getFramework(id: string): FrameworkConfig | undefined {
  return frameworks.find(f => f.id === id);
}
