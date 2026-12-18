import assert from 'node:assert/strict';
import test from 'node:test';
import { SYLLABUS_MODULES } from './syllabusModules';
import { TEXTBOOK_ENRICHMENT_BY_MODULE } from './textbookEnrichment';

test('every syllabus module has full textbook enrichment with intro, objectives, tables, and glossary', () => {
  assert.equal(SYLLABUS_MODULES.length, 10);

  for (const mod of SYLLABUS_MODULES) {
    const enrichment = TEXTBOOK_ENRICHMENT_BY_MODULE[mod.id];
    assert.ok(enrichment, `Missing textbook enrichment for module ${mod.id}`);
    assert.equal(enrichment.moduleId, mod.id);
    assert.ok(
      enrichment.chapterIntroduction.length >= 250,
      `Chapter intro too short for ${mod.id}: ${enrichment.chapterIntroduction.length} chars`,
    );
    assert.ok(
      enrichment.learningObjectives.length >= 4,
      `Expected >= 4 learning objectives for ${mod.id}, got ${enrichment.learningObjectives.length}`,
    );
    assert.ok(
      enrichment.estimatedMinutes >= 20,
      `Expected estimatedMinutes >= 20 for ${mod.id}, got ${enrichment.estimatedMinutes}`,
    );
    assert.ok(
      enrichment.referenceTables.length >= 2,
      `Expected >= 2 reference tables for ${mod.id}, got ${enrichment.referenceTables.length}`,
    );
    for (const table of enrichment.referenceTables) {
      assert.ok(table.headers.length >= 2, `Table ${table.id} has fewer than 2 headers`);
      assert.ok(table.rows.length >= 3, `Table ${table.id} has fewer than 3 rows`);
      for (const row of table.rows) {
        assert.equal(
          row.length,
          table.headers.length,
          `Table ${table.id} row column mismatch (${row.length} vs ${table.headers.length})`,
        );
      }
    }
    assert.ok(
      enrichment.glossary.length >= 6,
      `Expected >= 6 glossary terms for ${mod.id}, got ${enrichment.glossary.length}`,
    );
  }
});

test('every one of the 41 lessons has multi-paragraph book-grade prose', () => {
  let totalLessons = 0;

  for (const mod of SYLLABUS_MODULES) {
    const enrichment = TEXTBOOK_ENRICHMENT_BY_MODULE[mod.id];
    let modulePrimarySources = 0;
    for (const lesson of mod.lessons) {
      totalLessons += 1;
      const prose = enrichment.lessonProse[lesson.id];
      assert.ok(prose, `Missing lessonProse for ${mod.id} / ${lesson.id}`);
      assert.ok(
        prose.paragraphs.length >= 3,
        `Lesson ${lesson.id} has only ${prose.paragraphs.length} paragraphs (expected >= 3)`,
      );
      const totalChars = prose.paragraphs.join(' ').length;
      assert.ok(
        totalChars >= 900,
        `Lesson ${lesson.id} prose too short (${totalChars} chars; expected >= 900)`,
      );
      if (prose.primarySource && prose.primarySource.quote.length > 20) {
        modulePrimarySources += 1;
      }
    }
    assert.ok(
      modulePrimarySources >= 2,
      `Module ${mod.id} has only ${modulePrimarySources} primarySource quotes (expected >= 2)`,
    );
  }

  assert.equal(totalLessons, 41);
});
