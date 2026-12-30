/// <reference types="vite/client" />
import type { Field } from '@shared/schema';
import { CreateFieldSchema, GenerateAdvisoryInputSchema } from '@shared/validators';
import type { CreateFieldInput, GenerateAdvisoryInput } from '@shared/validators';

export const isDemo = import.meta.env?.MODE === 'demo';

export interface Scenario extends GenerateAdvisoryInput {
  id: string;
  fieldName: string;
  createdAt: string;
}

type Workspace = { fields: Field[]; plans: Scenario[] };
const key = 'agrismart.preview.v1';

function initialWorkspace(): Workspace {
  const plots = [
    { name: 'North Ridge', acreage: 28.5, soilType: 'Clay Loam', irrigationType: 'Drip Irrigation' },
    { name: 'Sunward Terraces', acreage: 42, soilType: 'Sandy Loam', irrigationType: 'Sprinkler System' },
    {
      name: 'Deccan Plateau',
      acreage: 65,
      soilType: 'Black Cotton Soil',
      irrigationType: 'Flood / Furrow Irrigation',
    },
  ];
  const fields = plots.map((plot, i) => ({
    ...plot,
    id: `10000000-0000-4000-8000-00000000000${i + 1}`,
    userId: 'demo',
    createdAt: new Date().toISOString(),
  }));
  return { fields, plans: [] };
}

// No database, shared tenant, API credentials or network requests in the public build.
let session: Workspace | undefined;
export function workspace(): Workspace {
  if (!session) {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (Array.isArray(saved?.fields) && Array.isArray(saved?.plans)) session = saved;
    } catch {
      /* Some in-app browsers disable access to sessionStorage. */
    }
  }
  return (session ??= initialWorkspace());
}

function save(data: Workspace) {
  session = data;
  try {
    sessionStorage.setItem(key, JSON.stringify(data));
  } catch {
    /* Continue in memory if storage is blocked or full. */
  }
}

export function addField(input: CreateFieldInput): Field {
  const result = CreateFieldSchema.safeParse(input);
  if (!result.success) throw new Error(result.error.issues[0].message);
  const field = {
    ...result.data,
    id: crypto.randomUUID(),
    userId: 'demo',
    createdAt: new Date().toISOString(),
  };
  const current = workspace();
  save({ ...current, fields: [field, ...current.fields] });
  return field;
}

export function addPlan(input: GenerateAdvisoryInput): Scenario {
  const result = GenerateAdvisoryInputSchema.safeParse(input);
  if (!result.success) throw new Error('Check the soil and weather values and try again.');
  const current = workspace();
  const field = current.fields.find((f) => f.id === input.fieldId);
  if (!field) throw new Error('Select a plot for this calendar.');
  const plan = {
    ...result.data,
    id: crypto.randomUUID(),
    fieldName: field.name,
    createdAt: new Date().toISOString(),
  };
  save({ ...current, plans: [plan, ...current.plans] });
  return plan;
}

/** Rainfall depth in mm × plot area in square metres, converted to cubic metres. */
export function grossRainfall(acres: number, mm: number) {
  return (mm * acres * 4046.8564224) / 1000;
}
