import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  BookText,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  FileText,
  Layers,
  Loader2,
  Quote,
  Search,
  Table2,
} from 'lucide-react';
import { SYLLABUS_MODULE_BY_ID } from '../data/syllabusModules';
import { getModuleTextbookEnrichment } from '../data/textbookEnrichment';
import { useLanguage } from '../i18n/LanguageContext';
import { useTranslatedTexts } from '../i18n/contentTranslator';
import { getLocalizedModule } from '../i18n/moduleTranslations';
import { calculateModuleMastery, type ParsedCorpus } from '../utils/corpusParser';
import type { ExamTrack, StudyProgress, SyllabusModuleId } from '../types/study';

type ReadingMode = 'textbook' | 'notes';

interface TopicChapterViewProps {
  moduleId: SyllabusModuleId;
  corpus: ParsedCorpus;
  progress: StudyProgress;
  onBack: () => void;
  onToggleLessonComplete: (lessonId: string) => void;
  onStartSwipe: (moduleId: SyllabusModuleId, rawTopic?: string) => void;
  onStartQuiz: (moduleId: SyllabusModuleId) => void;
}

export function TopicChapterView({
  moduleId,
  corpus,
  progress,
  onBack,
  onToggleLessonComplete,
  onStartSwipe,
  onStartQuiz,
}: TopicChapterViewProps) {
  const { language, t, tRole } = useLanguage();
  const mod = SYLLABUS_MODULE_BY_ID[moduleId];
  const enrichment = getModuleTextbookEnrichment(moduleId);
  const loc = getLocalizedModule(mod, language);
  const stats = corpus.moduleStats[moduleId];
  const mastery = calculateModuleMastery(corpus, moduleId, progress);

  const [readingMode, setReadingMode] = useState<ReadingMode>('textbook');
  const [questionTrack, setQuestionTrack] = useState<ExamTrack>('all');
  const [firstPassOnly, setFirstPassOnly] = useState(false);
  const [questionSearch, setQuestionSearch] = useState('');
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);

  const completedSet = useMemo(() => new Set(progress.completedLessonIds), [progress.completedLessonIds]);
  const lessonsDone = mod.lessons.filter((l) => completedSet.has(l.id)).length;

  const moduleQuestions = useMemo(() => {
    const q = questionSearch.trim().toLowerCase();
    return corpus.pastQuestionCards.filter((card) => {
      if (card.moduleId !== moduleId) return false;
      if (questionTrack !== 'all' && card.examTrack !== questionTrack) return false;
      if (firstPassOnly && !card.isFirstPass) return false;
      if (!q) return true;
      const hay = `${card.whatToStudy} ${card.studyAnswer} ${card.exam} ${card.year} ${card.rawTopic} ${card.figures.map((f) => f.name).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [corpus.pastQuestionCards, firstPassOnly, moduleId, questionSearch, questionTrack]);

  // Priority-ordered list of every text block in this chapter so top sections translate first
  const chapterTranslatableTexts = useMemo(() => {
    const list: string[] = [];
    list.push(enrichment.chapterIntroduction);
    list.push(...enrichment.learningObjectives);
    list.push(...stats.rawTopics);

    for (const ev of mod.timeline) {
      list.push(ev.title, ev.detail);
    }

    for (const lesson of mod.lessons) {
      list.push(lesson.period, lesson.summary, ...lesson.keyPoints, lesson.examFocus);
      const prose = enrichment.lessonProse[lesson.id];
      if (prose) {
        list.push(...prose.paragraphs);
        if (prose.subSections) {
          for (const sub of prose.subSections) {
            list.push(sub.heading, sub.body);
          }
        }
        if (prose.primarySource) {
          list.push(prose.primarySource.quote, prose.primarySource.attribution);
        }
      }
    }

    for (const table of enrichment.referenceTables) {
      list.push(table.title, table.caption, ...table.headers);
      for (const row of table.rows) {
        list.push(...row);
      }
    }

    for (const item of enrichment.glossary) {
      list.push(item.term, item.meaning);
    }

    for (const trap of mod.examTraps) {
      list.push(trap.confusion, trap.fact);
    }

    const visibleQs = moduleQuestions.slice(0, 15);
    for (const card of visibleQs) {
      list.push(card.whatToStudy);
    }
    if (expandedQuestionId) {
      const expanded = moduleQuestions.find((c) => c.id === expandedQuestionId);
      if (expanded) {
        list.push(expanded.whatToStudy, expanded.studyAnswer, expanded.studyExplanation);
        if (expanded.examTrapNote) list.push(expanded.examTrapNote);
        for (const f of expanded.figures) list.push(f.name);
      }
    }

    return list;
  }, [enrichment, expandedQuestionId, mod, moduleQuestions, stats.rawTopics]);

  const { tr, isTranslating, translationError, retryTranslation } = useTranslatedTexts(
    chapterTranslatableTexts,
    language,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('backToTopics')}</span>
        </button>

        {/* Reading Mode Switcher (Full Textbook vs Quick Revision Notes) */}
        <div
          role="group"
          aria-label={t('readingModeLabel')}
          className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg"
        >
          <button
            type="button"
            onClick={() => setReadingMode('textbook')}
            aria-pressed={readingMode === 'textbook'}
            className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              readingMode === 'textbook'
                ? 'bg-white text-[#1E3A8A] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookText className="w-3.5 h-3.5 shrink-0" />
            <span>{t('fullTextbookMode')}</span>
          </button>
          <button
            type="button"
            onClick={() => setReadingMode('notes')}
            aria-pressed={readingMode === 'notes'}
            className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              readingMode === 'notes'
                ? 'bg-white text-[#1E3A8A] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>{t('quickNotesMode')}</span>
          </button>
        </div>
      </div>

      {/* Subtle Live Translation Progress / Retry Notice (Only when active in Tamil/Hindi) */}
      {language !== 'en' && (isTranslating || translationError) && (
        <div
          role="status"
          aria-live="polite"
          className={`mb-6 rounded-lg border px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs ${
            translationError
              ? 'bg-red-50/70 border-red-200 text-[#B91C1C]'
              : 'bg-blue-50/70 border-blue-200/80 text-[#1E3A8A]'
          }`}
        >
          <span className="inline-flex items-center gap-2 font-medium">
            {isTranslating && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />}
            <span>{translationError ? t('translationErrorNotice') : t('translatingNotice')}</span>
          </span>
          {translationError && (
            <button
              type="button"
              onClick={retryTranslation}
              className="px-2.5 py-1 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-md cursor-pointer"
            >
              {t('retryTranslationBtn')}
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sticky Syllabus Navigation & Action Rail */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="space-y-2">
              <p className="font-mono text-xs text-[#1E3A8A] tabular-nums">
                {t('modulePrefix', { number: mod.number })} · {loc.syllabusTag}
              </p>
              <h1 className="font-display text-2xl font-semibold text-slate-900 leading-snug">
                {loc.title}
              </h1>
              {language !== 'en' && (
                <p className="text-xs text-slate-500">{mod.title}</p>
              )}
              <p className="text-xs font-mono text-slate-500 tabular-nums">
                {t('chapterStatsLine', {
                  era: mod.eraRange,
                  questions: stats.questionCount,
                  rows: stats.rowCount,
                })}
              </p>
              <p className="text-xs font-mono text-slate-600 tabular-nums">
                {t('estimatedReadTime', { minutes: enrichment.estimatedMinutes })} ·{' '}
                {t('tablesCountShort', { count: enrichment.referenceTables.length })} ·{' '}
                {t('termsCountShort', { count: enrichment.glossary.length })}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                <span>{t('lessonsCompleted')}</span>
                <span className="font-mono font-medium text-slate-900">
                  {lessonsDone} / {mod.lessons.length}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                <span>{t('swipeCardsMastered')}</span>
                <span className="font-mono font-medium text-[#047857]">
                  {mastery.mastered} / {mastery.total} ({mastery.percent}%)
                </span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#047857] rounded-full transition-all duration-300"
                  style={{ width: `${mastery.percent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onStartSwipe(moduleId)}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span>{t('swipeModuleDeck', { title: loc.shortTitle, total: mastery.total })}</span>
              </button>
              <button
                type="button"
                onClick={() => onStartQuiz(moduleId)}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                {t('takeModuleQuiz', { title: loc.shortTitle })}
              </button>
            </div>

            <nav aria-label={t('jumpToSection')} className="hidden lg:block pt-4 border-t border-slate-100 space-y-1.5">
              <p className="text-xs font-medium text-slate-500 mb-2">{t('jumpToSection')}</p>
              <a href="#chapter-timeline" className="block py-1 text-sm text-slate-600 hover:text-[#1E3A8A]">
                {t('sectionTimeline', { count: mod.timeline.length })}
              </a>
              <a href="#chapter-lessons" className="block py-1 text-sm text-slate-600 hover:text-[#1E3A8A]">
                {t('sectionLessons', { count: mod.lessons.length })}
              </a>
              <a href="#chapter-tables" className="block py-1 text-sm text-slate-600 hover:text-[#1E3A8A]">
                {t('sectionTables', { count: enrichment.referenceTables.length })}
              </a>
              <a href="#chapter-glossary" className="block py-1 text-sm text-slate-600 hover:text-[#1E3A8A]">
                {t('sectionGlossary', { count: enrichment.glossary.length })}
              </a>
              <a href="#chapter-traps" className="block py-1 text-sm text-slate-600 hover:text-[#1E3A8A]">
                {t('sectionTraps', { count: mod.examTraps.length })}
              </a>
              <a href="#chapter-past-questions" className="block py-1 text-sm text-slate-600 hover:text-[#1E3A8A]">
                {t('sectionPastQuestions', { count: stats.questionCount })}
              </a>
            </nav>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
            <h2 className="text-sm font-semibold text-slate-900">{t('rawTopicsTitle')}</h2>
            <p className="text-xs text-slate-500 leading-relaxed">{t('rawTopicsHint')}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {stats.rawTopics.map((rawTopic) => (
                <button
                  key={rawTopic}
                  type="button"
                  onClick={() => onStartSwipe(moduleId, rawTopic)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer text-left"
                >
                  {tr(rawTopic)}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Main Study Stage */}
        <div className="lg:col-span-8 space-y-10 min-w-0">
          {/* Chapter Introduction & Learning Objectives */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                {t('chapterOverview')}
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {t('estimatedReadTime', { minutes: enrichment.estimatedMinutes })}
              </span>
            </div>

            <p data-testid="chapter-intro" className="text-[15.5px] text-slate-800 leading-[1.78]">
              {readingMode === 'textbook' ? tr(enrichment.chapterIntroduction) : loc.overview}
            </p>

            {/* Learning Objectives */}
            <div className="bg-[#F8FAFC] border border-slate-200/90 rounded-lg p-5 space-y-3">
              <p className="text-xs font-mono font-semibold uppercase tracking-wide text-[#1E3A8A]">
                {t('learningObjectivesHeading')}
              </p>
              <ol className="space-y-2">
                {enrichment.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                    <span className="font-mono text-xs font-semibold text-[#1E3A8A] mt-0.5 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{tr(obj)}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-500 tabular-nums pt-2 border-t border-slate-100">
              <span>{t('tnpscQuestionsLabel', { count: stats.tnpscCount })}</span>
              <span aria-hidden="true">·</span>
              <span>{t('upscQuestionsLabel', { count: stats.upscCount })}</span>
              <span aria-hidden="true">·</span>
              <span>{t('firstPassQsLabel', { count: stats.firstPassCount })}</span>
            </div>
          </section>

          {/* Chronological Timeline */}
          <section id="chapter-timeline" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-slate-900">
                {t('timelineHeading')}
              </h2>
              <p className="text-sm text-slate-500">{t('timelineSubtitle')}</p>
            </div>

            <ol className="divide-y divide-slate-100">
              {mod.timeline.map((ev, idx) => (
                <li key={`${ev.year}-${idx}`} className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                  <div className="sm:col-span-3 font-mono text-xs font-semibold text-[#1E3A8A] tabular-nums pt-0.5">
                    {ev.year}
                  </div>
                  <div className="sm:col-span-9 space-y-1">
                    <p className="text-sm font-semibold text-slate-900">{tr(ev.title)}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{tr(ev.detail)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Complete End-to-End Textbook Lessons */}
          <section id="chapter-lessons" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-semibold text-slate-900">
                  {t('lessonsHeading')}
                </h2>
                <p className="text-sm text-slate-600">{t('lessonsSubtitle')}</p>
              </div>
              <span className="font-mono text-xs text-slate-500 shrink-0">
                {readingMode === 'textbook' ? t('fullTextbookMode') : t('quickNotesMode')}
              </span>
            </div>

            <div className="space-y-6">
              {mod.lessons.map((lesson, idx) => {
                const isDone = completedSet.has(lesson.id);
                const localizedLessonTitle = loc.getLessonTitle(lesson.id, lesson.title);
                const prose = enrichment.lessonProse[lesson.id];

                return (
                  <article
                    key={lesson.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
                      <div className="space-y-1">
                        <p className="font-mono text-xs text-[#1E3A8A] tabular-nums">
                          {t('lessonNumberPrefix', { num: String(idx + 1).padStart(2, '0') })} ·{' '}
                          {tr(lesson.period)}
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 leading-snug">
                          {localizedLessonTitle}
                        </h3>
                        {language !== 'en' && (
                          <p className="text-xs text-slate-400">{lesson.title}</p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleLessonComplete(lesson.id)}
                        aria-pressed={isDone}
                        className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                          isDone
                            ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 shrink-0" />
                        )}
                        <span>{isDone ? t('completed') : t('markRead')}</span>
                      </button>
                    </div>

                    {/* Full Textbook Narrative View */}
                    {readingMode === 'textbook' && prose ? (
                      <div className="space-y-5">
                        <div className="space-y-4">
                          <p className="text-xs font-mono uppercase tracking-wide text-slate-500">
                            {t('inDepthExplanation')}
                          </p>
                          {prose.paragraphs.map((paragraph, pIdx) => (
                            <p
                              key={pIdx}
                              className="text-[15.5px] text-slate-800 leading-[1.8]"
                            >
                              {tr(paragraph)}
                            </p>
                          ))}
                        </div>

                        {/* Thematic Sub-Sections */}
                        {prose.subSections && prose.subSections.length > 0 && (
                          <div className="grid grid-cols-1 gap-3.5 pt-1">
                            {prose.subSections.map((sub, sIdx) => (
                              <div
                                key={sIdx}
                                className="bg-[#F8FAFC] border border-slate-200/80 rounded-lg p-4 sm:p-5 space-y-1.5"
                              >
                                <h4 className="font-display text-base font-semibold text-slate-900">
                                  {tr(sub.heading)}
                                </h4>
                                <p className="text-sm text-slate-700 leading-relaxed">
                                  {tr(sub.body)}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Primary Historical Source / Quote */}
                        {prose.primarySource && (
                          <blockquote className="border-l-2 border-[#1E3A8A]/45 bg-slate-50/80 rounded-r-lg px-5 py-4 space-y-2">
                            <div className="flex items-center gap-2 text-xs font-mono text-[#1E3A8A]">
                              <Quote className="w-3.5 h-3.5 shrink-0" />
                              <span>{t('primarySourceLabel')}</span>
                            </div>
                            <p className="font-display text-[15px] italic text-slate-800 leading-relaxed">
                              “{tr(prose.primarySource.quote)}”
                            </p>
                            <footer className="text-xs text-slate-500">
                              — {tr(prose.primarySource.attribution)}
                            </footer>
                          </blockquote>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-700 leading-relaxed">{tr(lesson.summary)}</p>
                    )}

                    {/* Structured Key Revision Takeaways */}
                    <div className="pt-3 border-t border-slate-100 space-y-3">
                      <p className="text-xs font-mono uppercase tracking-wide text-slate-500">
                        {t('keyRevisionPoints')}
                      </p>
                      <ul className="space-y-2.5">
                        {lesson.keyPoints.map((rawPoint, pIdx) => {
                          const point = tr(rawPoint);
                          const colonIdx = point.indexOf(':');
                          const hasLead = colonIdx > 0 && colonIdx < 75;
                          return (
                            <li key={pIdx} className="text-[14.5px] text-slate-800 leading-relaxed pl-4 relative">
                              <span
                                aria-hidden="true"
                                className="absolute left-0 top-2.5 w-1.5 h-1.5 rounded-full bg-slate-400"
                              />
                              {hasLead ? (
                                <>
                                  <strong className="font-semibold text-slate-900">
                                    {point.slice(0, colonIdx + 1)}
                                  </strong>
                                  {point.slice(colonIdx + 1)}
                                </>
                              ) : (
                                point
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-700">
                      <span className="font-semibold text-[#1E3A8A]">{t('examFocusLabel')}</span>
                      {tr(lesson.examFocus)}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Textbook Reference & Comparison Tables */}
          <section id="chapter-tables" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-3">
              <Table2 className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  {t('referenceTablesHeading')}
                </h2>
                <p className="text-sm text-slate-600">{t('referenceTablesSubtitle')}</p>
              </div>
            </div>

            <div className="space-y-7">
              {enrichment.referenceTables.map((table) => (
                <div key={table.id} className="space-y-2.5">
                  <div className="space-y-0.5">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900">
                      {tr(table.title)}
                    </h3>
                    <p className="text-xs text-slate-500">{tr(table.caption)}</p>
                  </div>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          {table.headers.map((header, hIdx) => (
                            <th
                              key={hIdx}
                              scope="col"
                              className="px-4 py-2.5 text-xs font-mono font-semibold text-slate-700 whitespace-nowrap"
                            >
                              {tr(header)}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-50/70 transition-colors">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-2.5 align-top leading-relaxed ${
                                  cIdx === 0
                                    ? 'font-medium text-slate-900'
                                    : 'text-slate-700'
                                }`}
                              >
                                {tr(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Key Historical Terms & Glossary */}
          <section id="chapter-glossary" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  {t('glossaryHeading')}
                </h2>
                <p className="text-sm text-slate-600">{t('glossarySubtitle')}</p>
              </div>
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {enrichment.glossary.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8FAFC] border border-slate-200/80 rounded-lg p-4 space-y-1"
                >
                  <dt className="font-display text-sm font-semibold text-slate-900">
                    {tr(item.term)}
                  </dt>
                  <dd className="text-sm text-slate-700 leading-relaxed">
                    {tr(item.meaning)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* High-Yield Exam Traps */}
          <section id="chapter-traps" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  {t('trapsHeading')}
                </h2>
                <p className="text-sm text-slate-600">{t('trapsSubtitle')}</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {mod.examTraps.map((trap, idx) => (
                <div key={idx} className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#B91C1C]">{t('commonTrap')}</p>
                    <p className="text-sm text-slate-700 leading-relaxed">{tr(trap.confusion)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#047857]">{t('verifiedExamFact')}</p>
                    <p className="text-sm text-slate-900 font-medium leading-relaxed">{tr(trap.fact)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* All Linked Past-Exam Questions in this Module */}
          <section id="chapter-past-questions" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  {t('pastQsHeading', { count: moduleQuestions.length })}
                </h2>
                <p className="text-sm text-slate-500">{t('pastQsSubtitle')}</p>
              </div>
              <button
                type="button"
                onClick={() => onStartSwipe(moduleId)}
                className="min-h-[40px] px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t('practiceAsSwipeCards')}
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <label htmlFor="chapter-q-search" className="sr-only">
                  {t('filterChapterQsLabel')}
                </label>
                <input
                  id="chapter-q-search"
                  type="search"
                  value={questionSearch}
                  onChange={(e) => setQuestionSearch(e.target.value)}
                  placeholder={t('filterChapterQsPlaceholder')}
                  className="w-full min-h-[40px] pl-9 pr-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['all', 'tnpsc', 'upsc'] as const).map((track) => (
                    <button
                      key={track}
                      type="button"
                      onClick={() => setQuestionTrack(track)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                        questionTrack === track
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {track === 'all' ? t('trackAllShort') : track.toUpperCase()}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setFirstPassOnly((prev) => !prev)}
                  aria-pressed={firstPassOnly}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border cursor-pointer whitespace-nowrap ${
                    firstPassOnly
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t('firstPassOnly')}
                </button>
              </div>
            </div>

            {moduleQuestions.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">{t('noPastQsMatch')}</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {moduleQuestions.map((card) => {
                  const isOpen = expandedQuestionId === card.id;
                  return (
                    <div key={card.id} className="py-3.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setExpandedQuestionId(isOpen ? null : card.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left flex items-start justify-between gap-4 py-1 cursor-pointer group"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono text-slate-500 tabular-nums">
                            <span className="text-[#1E3A8A] font-medium">{card.exam}</span>
                            <span aria-hidden="true">·</span>
                            <span>{card.year}</span>
                            <span aria-hidden="true">·</span>
                            <span>{card.questionNo}</span>
                            {card.isFirstPass && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#047857]">{t('firstPassBadge')}</span>
                              </>
                            )}
                          </div>
                          <p className="text-sm font-medium text-slate-900 group-hover:text-[#1E3A8A] transition-colors">
                            {tr(card.whatToStudy)}
                          </p>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="mt-3 p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5 text-sm">
                          <p className="text-slate-900">
                            <span className="font-semibold text-[#047857]">
                              {t('verifiedKeyLabel')}
                            </span>
                            {tr(card.studyAnswer)}
                          </p>
                          <p className="text-slate-700 leading-relaxed">{tr(card.studyExplanation)}</p>
                          {card.examTrapNote && (
                            <p className="text-xs text-[#B91C1C] leading-relaxed">
                              {tr(card.examTrapNote)}
                            </p>
                          )}
                          <div className="pt-2 border-t border-slate-200 text-xs text-slate-600">
                            <span className="font-medium text-slate-700">
                              {t('figuresInPaperLabel')}
                            </span>
                            {card.figures.map((f) => `${tr(f.name)} (${tRole(f.role)})`).join(' · ')}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
