import assert from 'node:assert/strict';
import test from 'node:test';
import {
  chunkTextsForTranslation,
  clearMemoryTranslationCacheForTests,
  getCachedTranslation,
} from './contentTranslator';

test('chunkTextsForTranslation deduplicates, trims, and enforces max items and max chars', () => {
  const input = [
    '  Indus Valley Civilization  ',
    'Indus Valley Civilization',
    '',
    '   ',
    'Mauryan Empire',
    'Gupta Golden Age',
    'Imperial Cholas',
    'Self-Respect Movement',
  ];

  const chunks = chunkTextsForTranslation(input, 2, 1000);
  assert.equal(chunks.length, 3);
  assert.deepEqual(chunks[0], ['Indus Valley Civilization', 'Mauryan Empire']);
  assert.deepEqual(chunks[1], ['Gupta Golden Age', 'Imperial Cholas']);
  assert.deepEqual(chunks[2], ['Self-Respect Movement']);
});

test('chunkTextsForTranslation splits chunks by character budget', () => {
  const longA = 'A'.repeat(200);
  const longB = 'B'.repeat(200);
  const longC = 'C'.repeat(200);

  const chunks = chunkTextsForTranslation([longA, longB, longC], 20, 350);
  assert.equal(chunks.length, 3);
  assert.deepEqual(chunks[0], [longA]);
  assert.deepEqual(chunks[1], [longB]);
  assert.deepEqual(chunks[2], [longC]);
});

test('getCachedTranslation returns identity for English and undefined for uncached Tamil/Hindi', () => {
  clearMemoryTranslationCacheForTests();
  assert.equal(getCachedTranslation('en', 'Ashoka Edicts'), 'Ashoka Edicts');
  assert.equal(getCachedTranslation('ta', 'Ashoka Edicts'), undefined);
  assert.equal(getCachedTranslation('hi', 'Ashoka Edicts'), undefined);
});
