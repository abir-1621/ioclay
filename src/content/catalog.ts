/**
 * Site structure and relationships. Copy lives in messages/<locale>.json under the `key`.
 * This module is the seam for a future headless CMS: replace these arrays with CMS queries
 * that return the same shapes and the pages keep working.
 */

export type PillarSlug = 'ai-for-business' | 'automation';
export type IndustrySlug = 'fintech' | 'e-commerce' | 'healthcare' | 'logistics' | 'manufacturing' | 'public-sector';
export type StartupTrackSlug = 'build-with-us' | 'investor-readiness' | 'ventures';

export type Service = {
  slug: string;
  key: string;
  pillar: PillarSlug;
  stack: string[];
  industries: IndustrySlug[];
  insightCategories: string[];
};

export type Pillar = {
  slug: PillarSlug;
  key: 'ai' | 'automation';
  services: string[];
};

export const pillars: Pillar[] = [
  {
    slug: 'ai-for-business',
    key: 'ai',
    services: ['ai-strategy', 'ai-agents-llm-integration', 'knowledge-systems-rag', 'ai-product-development'],
  },
  {
    slug: 'automation',
    key: 'automation',
    services: ['process-automation', 'systems-integration', 'data-pipelines', 'internal-tools'],
  },
];

export const services: Service[] = [
  {
    slug: 'ai-strategy',
    key: 'aiStrategy',
    pillar: 'ai-for-business',
    stack: ['OpenAI', 'Anthropic', 'Google Gemini', 'Azure AI', 'AWS Bedrock', 'Open-weight models'],
    industries: ['fintech', 'healthcare', 'manufacturing', 'public-sector'],
    insightCategories: ['ai'],
  },
  {
    slug: 'ai-agents-llm-integration',
    key: 'aiAgents',
    pillar: 'ai-for-business',
    stack: ['TypeScript', 'Python', 'LangGraph', 'Model Context Protocol', 'OpenAI', 'Anthropic', 'Temporal'],
    industries: ['e-commerce', 'logistics', 'fintech'],
    insightCategories: ['ai'],
  },
  {
    slug: 'knowledge-systems-rag',
    key: 'rag',
    pillar: 'ai-for-business',
    stack: ['PostgreSQL + pgvector', 'Elasticsearch', 'Qdrant', 'LlamaIndex', 'Unstructured', 'Python'],
    industries: ['healthcare', 'public-sector', 'manufacturing'],
    insightCategories: ['ai'],
  },
  {
    slug: 'ai-product-development',
    key: 'aiProduct',
    pillar: 'ai-for-business',
    stack: ['Next.js', 'React Native', 'Python', 'FastAPI', 'PostgreSQL', 'Vercel', 'AWS'],
    industries: ['fintech', 'e-commerce', 'healthcare'],
    insightCategories: ['ai', 'startups'],
  },
  {
    slug: 'process-automation',
    key: 'processAutomation',
    pillar: 'automation',
    stack: ['n8n', 'Temporal', 'Python', 'UiPath', 'Power Automate', 'Zapier'],
    industries: ['logistics', 'manufacturing', 'fintech'],
    insightCategories: ['automation'],
  },
  {
    slug: 'systems-integration',
    key: 'systemsIntegration',
    pillar: 'automation',
    stack: ['REST & GraphQL', 'Webhooks', 'Kafka', 'SAP', 'Salesforce', 'HubSpot', 'Odoo'],
    industries: ['e-commerce', 'manufacturing', 'logistics'],
    insightCategories: ['automation', 'engineering'],
  },
  {
    slug: 'data-pipelines',
    key: 'dataPipelines',
    pillar: 'automation',
    stack: ['dbt', 'Airflow', 'Dagster', 'BigQuery', 'Snowflake', 'PostgreSQL'],
    industries: ['fintech', 'e-commerce', 'healthcare'],
    insightCategories: ['automation', 'engineering'],
  },
  {
    slug: 'internal-tools',
    key: 'internalTools',
    pillar: 'automation',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Retool', 'Supabase'],
    industries: ['logistics', 'public-sector', 'manufacturing'],
    insightCategories: ['automation', 'engineering'],
  },
];

export type Industry = { slug: IndustrySlug; key: string; services: string[] };

export const industries: Industry[] = [
  { slug: 'fintech', key: 'fintech', services: ['ai-agents-llm-integration', 'data-pipelines', 'process-automation'] },
  { slug: 'e-commerce', key: 'ecommerce', services: ['ai-agents-llm-integration', 'systems-integration', 'data-pipelines'] },
  { slug: 'healthcare', key: 'healthcare', services: ['knowledge-systems-rag', 'data-pipelines', 'ai-strategy'] },
  { slug: 'logistics', key: 'logistics', services: ['process-automation', 'internal-tools', 'ai-agents-llm-integration'] },
  { slug: 'manufacturing', key: 'manufacturing', services: ['systems-integration', 'process-automation', 'knowledge-systems-rag'] },
  { slug: 'public-sector', key: 'publicSector', services: ['knowledge-systems-rag', 'internal-tools', 'ai-strategy'] },
];

export type StartupTrack = { slug: StartupTrackSlug; key: 'build' | 'investorReadiness' | 'ventures' };

export const startupTracks: StartupTrack[] = [
  { slug: 'build-with-us', key: 'build' },
  { slug: 'investor-readiness', key: 'investorReadiness' },
  { slug: 'ventures', key: 'ventures' },
];

export const legalDocs = ['privacy', 'cookies', 'terms', 'imprint'] as const;
export type LegalDoc = (typeof legalDocs)[number];

export const getPillar = (slug: string) => pillars.find((p) => p.slug === slug);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
export const getTrack = (slug: string) => startupTracks.find((t) => t.slug === slug);
export const servicesForPillar = (pillar: PillarSlug) => services.filter((s) => s.pillar === pillar);
