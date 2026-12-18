import { TEXTBOOK_ENRICHMENT_PART_1 } from './textbookEnrichmentPart1';
import { TEXTBOOK_ENRICHMENT_PART_2 } from './textbookEnrichmentPart2';
import type { ModuleTextbookEnrichment, SyllabusModuleId } from '../types/study';

export const TEXTBOOK_ENRICHMENT_BY_MODULE: Record<SyllabusModuleId, ModuleTextbookEnrichment> = {
  ...TEXTBOOK_ENRICHMENT_PART_1,
  ...TEXTBOOK_ENRICHMENT_PART_2,
};

export function getModuleTextbookEnrichment(
  moduleId: SyllabusModuleId,
): ModuleTextbookEnrichment {
  return TEXTBOOK_ENRICHMENT_BY_MODULE[moduleId];
}
