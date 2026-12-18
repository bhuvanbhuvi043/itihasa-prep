import test from 'node:test';
import assert from 'node:assert/strict';
import { SYLLABUS_MODULES } from '../data/syllabusModules';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_OPTIONS,
  UI_TRANSLATIONS,
  translate,
  translateExamRole,
  type AppLanguage,
  type TranslationKey,
} from './translations';
import { getLocalizedModule, MODULE_TRANSLATIONS } from './moduleTranslations';
import { resolveInitialLanguage } from './LanguageContext';

test('English is configured as the primary default language', () => {
  assert.equal(DEFAULT_LANGUAGE, 'en');
  assert.equal(LANGUAGE_OPTIONS[0].code, 'en');
  assert.equal(LANGUAGE_OPTIONS[0].isPrimary, true);
  assert.equal(resolveInitialLanguage('', null), 'en');
  assert.equal(resolveInitialLanguage('?lang=fr', 'invalid'), 'en');
  assert.equal(resolveInitialLanguage('', 'ta'), 'ta');
  assert.equal(resolveInitialLanguage('?lang=hi', 'ta'), 'hi');
});

test('all UI translation keys exist and are non-empty across English, Tamil, and Hindi', () => {
  const keys = Object.keys(UI_TRANSLATIONS.en) as TranslationKey[];
  const langs: AppLanguage[] = ['en', 'ta', 'hi'];
  assert.ok(keys.length > 100);

  for (const lang of langs) {
    for (const key of keys) {
      const val = translate(lang, key);
      assert.equal(typeof val, 'string', `${lang}.${key} must be a string`);
      assert.ok(val.trim().length > 0, `${lang}.${key} must not be empty`);
    }
  }
});

test('parameter interpolation replaces placeholders cleanly in all languages', () => {
  assert.equal(translate('en', 'cardCounter', { current: 2, total: 432 }), 'Card 2 of 432');
  assert.equal(translate('ta', 'cardCounter', { current: 2, total: 432 }), 'அட்டை 2 / 432');
  assert.equal(translate('hi', 'cardCounter', { current: 2, total: 432 }), 'कार्ड 2 / 432');
});

test('all 10 syllabus modules and all 41 lessons have Tamil and Hindi translations', () => {
  for (const mod of SYLLABUS_MODULES) {
    for (const lang of ['ta', 'hi'] as const) {
      const loc = getLocalizedModule(mod, lang);
      assert.ok(loc.title.length > 0, `Missing ${lang} title for ${mod.id}`);
      assert.ok(loc.shortTitle.length > 0, `Missing ${lang} shortTitle for ${mod.id}`);
      assert.ok(loc.overview.length > 20, `Missing ${lang} overview for ${mod.id}`);
      for (const lesson of mod.lessons) {
        const localizedLesson = MODULE_TRANSLATIONS[lang][mod.id].lessonTitles[lesson.id];
        assert.ok(
          localizedLesson && localizedLesson.trim().length > 0,
          `Missing ${lang} lesson title for ${mod.id}/${lesson.id}`
        );
      }
    }
  }
});

test('exam role translation localizes TNPSC/UPSC roles while preserving English verbatim', () => {
  assert.equal(translateExamRole('en', 'Distractor'), 'Distractor');
  assert.equal(translateExamRole('ta', 'Answer'), 'சரியான விடை');
  assert.equal(translateExamRole('ta', 'Distractor'), 'குழப்பும் விருப்பம்');
  assert.equal(translateExamRole('hi', 'Answer'), 'सही उत्तर');
  assert.equal(translateExamRole('hi', 'False statement'), 'असत्य कथन');
});
