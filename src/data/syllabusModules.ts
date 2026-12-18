import type { SyllabusModule, SyllabusModuleId } from '../types/study';
import { SYLLABUS_MODULES_PART_1 } from './syllabusModulesPart1';
import { SYLLABUS_MODULES_PART_2 } from './syllabusModulesPart2';

export const SYLLABUS_MODULES: SyllabusModule[] = [
  ...SYLLABUS_MODULES_PART_1,
  ...SYLLABUS_MODULES_PART_2,
];

export const SYLLABUS_MODULE_BY_ID: Record<SyllabusModuleId, SyllabusModule> =
  SYLLABUS_MODULES.reduce((acc, mod) => {
    acc[mod.id] = mod;
    return acc;
  }, {} as Record<SyllabusModuleId, SyllabusModule>);

export const RAW_TOPIC_TO_MODULE: Record<string, SyllabusModuleId> = (() => {
  const map: Record<string, SyllabusModuleId> = {};
  for (const mod of SYLLABUS_MODULES) {
    for (const rawTopic of mod.rawTopics) {
      map[rawTopic.toLowerCase()] = mod.id;
    }
  }
  return map;
})();

export function mapRawTopicToModule(rawTopic: string): SyllabusModuleId {
  const key = rawTopic.trim().toLowerCase();
  if (RAW_TOPIC_TO_MODULE[key]) {
    return RAW_TOPIC_TO_MODULE[key];
  }
  if (key.includes('tamil nadu resistance')) return 'tn-resistance';
  if (key.includes('tamil literature')) return 'tamil-literature';
  if (key.includes('tamil nadu') && (key.includes('reform') || key.includes('labour') || key.includes('political'))) {
    return 'tn-reform';
  }
  if (key.includes('tamil nadu') && (key.includes('freedom') || key.includes('nationalism'))) {
    return 'freedom-struggle';
  }
  if (key.includes('tamil nadu')) return 'tamil-history';
  if (key.includes('ancient') || key.includes('archaeology')) return 'ancient-india';
  if (key.includes('medieval')) return 'medieval-india';
  if (key.includes('1857') || key.includes('colonial') || key.includes('resistance')) return 'colonial-1857';
  if (key.includes('reform')) return 'social-reform';
  if (key.includes('freedom') || key.includes('modern') || key.includes('world war')) return 'freedom-struggle';
  return 'post-independence-culture';
}
