import { projects as fallbackProjects, roleRates as fallbackRoleRates, type Project, type RoleRate } from '@/lib/mock-data';

type JsonRecord = Record<string, unknown>;

type IntegrationPayload = {
  projects?: Project[];
  roleRates?: RoleRate[];
};

export type IntegrationResult = {
  projects: Project[];
  roleRates: RoleRate[];
  sources: {
    aistart_with_llm: JsonRecord | null;
    api: JsonRecord | null;
    estimator_moduleF: JsonRecord | null;
    parder_agent: JsonRecord | null;
  };
};

const endpointMap = {
  aistart_with_llm: process.env.AISTART_WITH_LLM_URL,
  api: process.env.API_URL,
  estimator_moduleF: process.env.ESTIMATOR_MODULEF_URL,
  parder_agent: process.env.PARDER_AGENT_URL
} as const;

async function readJson(url?: string): Promise<JsonRecord | null> {
  if (!url) return null;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store'
    });

    if (!response.ok) return null;

    return (await response.json()) as JsonRecord;
  } catch {
    return null;
  }
}

function readPayload(source: JsonRecord | null): IntegrationPayload {
  if (!source) return {};

  const container = (source.data ?? source.payload ?? source) as JsonRecord;

  return {
    projects: Array.isArray(container.projects) ? (container.projects as Project[]) : undefined,
    roleRates: Array.isArray(container.roleRates) ? (container.roleRates as RoleRate[]) : undefined
  };
}

export async function getIntegratedData(): Promise<IntegrationResult> {
  const [aistart_with_llm, api, estimator_moduleF, parder_agent] = await Promise.all([
    readJson(endpointMap.aistart_with_llm),
    readJson(endpointMap.api),
    readJson(endpointMap.estimator_moduleF),
    readJson(endpointMap.parder_agent)
  ]);

  const payloads = [aistart_with_llm, api, estimator_moduleF, parder_agent].map(readPayload);

  const projects = payloads.find((item) => item.projects?.length)?.projects ?? fallbackProjects;
  const roleRates = payloads.find((item) => item.roleRates?.length)?.roleRates ?? fallbackRoleRates;

  return {
    projects,
    roleRates,
    sources: {
      aistart_with_llm,
      api,
      estimator_moduleF,
      parder_agent
    }
  };
}