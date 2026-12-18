import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  calculateModuleMastery,
  filterSwipeDeck,
  parseExamCorpus,
} from './corpusParser';
import { SYLLABUS_MODULES } from '../data/syllabusModules';
import { DEFAULT_PROGRESS } from './storage';

const rawText = fs.readFileSync(
  path.resolve(process.cwd(), 'public/assets/aistudio/Tnpsc-Upsc_History_08cdf825.txt'),
  'utf8'
);

test('parses all 1,031 past-exam rows from attached TNPSC/UPSC file', () => {
  const corpus = parseExamCorpus(rawText);
  assert.equal(corpus.rows.length, 1031);
  assert.equal(corpus.pastQuestionCards.length, 404);
  assert.equal(corpus.rawTopics.length, 47);
  assert.deepEqual(corpus.yearRange, [2011, 2026]);
});

test('maps 100% of raw rows into the 10 syllabus modules with non-empty stats', () => {
  const corpus = parseExamCorpus(rawText);
  let totalMappedRows = 0;
  for (const mod of SYLLABUS_MODULES) {
    const stat = corpus.moduleStats[mod.id];
    assert.ok(stat, `Missing stats for ${mod.id}`);
    assert.ok(stat.rowCount > 0, `Expected rows in ${mod.id}`);
    assert.ok(stat.questionCount > 0, `Expected questions in ${mod.id}`);
    totalMappedRows += stat.rowCount;
  }
  assert.equal(totalMappedRows, 1031);
});

test('generates authentic, duplicate-free MCQ quiz questions with verified answers', () => {
  const corpus = parseExamCorpus(rawText);
  assert.ok(corpus.quizQuestions.length >= 90, `Expected >= 90 MCQs, got ${corpus.quizQuestions.length}`);
  for (const q of corpus.quizQuestions) {
    assert.ok(q.options.includes(q.correctAnswer), `Correct answer missing from options in ${q.id}`);
    assert.equal(new Set(q.options).size, q.options.length, `Duplicate options in ${q.id}`);
    assert.ok(q.options.length >= 3 && q.options.length <= 5, `Unexpected option count in ${q.id}`);
  }
});

test('normalizes top historical figures and ranks Mahatma Gandhi and Periyar first', () => {
  const corpus = parseExamCorpus(rawText);
  assert.equal(corpus.figures[0].displayName, 'Mahatma Gandhi');
  assert.equal(corpus.figures[0].totalAppearances, 49);
  assert.equal(corpus.figures[1].displayName, 'Periyar E. V. Ramasamy');
  assert.equal(corpus.figures[1].totalAppearances, 27);
  const rajaji = corpus.figures.find((f) => f.displayName === 'C. Rajagopalachari');
  assert.ok(rajaji);
  assert.equal(rajaji.totalAppearances, 11);
});

test('filters swipe deck accurately by module, exam track, revision pass, queue, and search', () => {
  const corpus = parseExamCorpus(rawText);
  const tnResistance = filterSwipeDeck(
    corpus,
    {
      moduleId: 'tn-resistance',
      rawTopic: 'all',
      examTrack: 'all',
      revisionPass: 'first-pass',
      sourceMode: 'past-questions',
      queueFilter: 'all',
      searchQuery: '',
    },
    DEFAULT_PROGRESS
  );
  assert.ok(tnResistance.length > 0);
  assert.ok(tnResistance.every((c) => c.moduleId === 'tn-resistance' && c.isFirstPass));

  const masteredId = tnResistance[0].id;
  const progress = { ...DEFAULT_PROGRESS, masteredIds: [masteredId], bookmarkedIds: [masteredId] };

  const bookmarkedOnly = filterSwipeDeck(
    corpus,
    {
      moduleId: 'all',
      rawTopic: 'all',
      examTrack: 'all',
      revisionPass: 'all',
      sourceMode: 'mixed',
      queueFilter: 'bookmarked',
      searchQuery: '',
    },
    progress
  );
  assert.equal(bookmarkedOnly.length, 1);
  assert.equal(bookmarkedOnly[0].id, masteredId);

  const mastery = calculateModuleMastery(corpus, 'tn-resistance', progress);
  assert.equal(mastery.mastered, 1);
  assert.ok(mastery.percent > 0);
});
