import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Layers, Search, X } from 'lucide-react';
import { SYLLABUS_MODULES } from '../data/syllabusModules';
import { getModuleTextbookEnrichment } from '../data/textbookEnrichment';
import { useLanguage } from '../i18n/LanguageContext';
import { useTranslatedTexts } from '../i18n/contentTranslator';
import { getLocalizedModule, MODULE_TRANSLATIONS } from '../i18n/moduleTranslations';
import { calculateModuleMastery, type ParsedCorpus } from '../utils/corpusParser';
import type { ExamTrack, StudyProgress, SyllabusModuleId } from '../types/study';

interface TopicsViewProps {
  corpus: ParsedCorpus;
  progress: StudyProgress;
  onOpenChapter: (moduleId: SyllabusModuleId) => void;
  onSwipeModule: (moduleId: SyllabusModuleId, examTrack?: ExamTrack) => void;
  onOpenQuiz: (moduleId: SyllabusModuleId | 'all') => void;
}

export function TopicsView({
  corpus,
  progress,
  onOpenChapter,
  onSwipeModule,
  onOpenQuiz,
}: TopicsViewProps) {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [examFilter, setExamFilter] = useState<ExamTrack>('all');

  const overallMastered = progress.masteredIds.length;
  const totalCards = corpus.allCards.length;
  const overallPercent = totalCards > 0 ? Math.round((overallMastered / totalCards) * 100) : 0;

  const topFigureNames = useMemo(
    () => SYLLABUS_MODULES.flatMap((m) => corpus.moduleStats[m.id]?.topFigures ?? []),
    [corpus.moduleStats],
  );
  const { tr } = useTranslatedTexts(topFigureNames, language);

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SYLLABUS_MODULES.filter((mod) => {
      const stats = corpus.moduleStats[mod.id];
      if (examFilter === 'upsc' && stats.upscCount === 0) return false;
      if (examFilter === 'tnpsc' && stats.tnpscCount === 0) return false;
      if (!q) return true;
      const taMod = MODULE_TRANSLATIONS.ta[mod.id];
      const hiMod = MODULE_TRANSLATIONS.hi[mod.id];
      const hay = [
        mod.title,
        mod.syllabusTag,
        mod.overview,
        taMod.title,
        taMod.overview,
        ...Object.values(taMod.lessonTitles),
        hiMod.title,
        hiMod.overview,
        ...Object.values(hiMod.lessonTitles),
        ...mod.rawTopics,
        ...stats.topFigures,
        ...mod.lessons.map((l) => l.title),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [corpus.moduleStats, examFilter, searchQuery]);

  const lessonUnit =
    progress.completedLessonIds.length === 1 ? t('lessonSingular') : t('lessonPlural');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-10">
      {/* Editorial Header & Corpus Summary */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-mono tracking-wide text-[#1E3A8A] tabular-nums">
              {t('topicsEyebrow', { start: corpus.yearRange[0], end: corpus.yearRange[1] })}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-slate-900 leading-[1.15]">
              {t('topicsHeading')}
            </h1>
            <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
              {t('topicsSubtitle')}
            </p>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium text-slate-700">{t('revisionMastery')}</span>
              <span className="font-mono text-sm font-semibold text-[#1E3A8A] tabular-nums">
                {overallMastered} / {totalCards} ({overallPercent}%)
              </span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1E3A8A] rounded-full transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-slate-500 tabular-nums pt-0.5">
              <span>
                {t('lessonsRead', { count: progress.completedLessonIds.length, unit: lessonUnit })}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t('markedReview', { count: progress.reviewIds.length })}</span>
              <span aria-hidden="true">·</span>
              <span>{t('savedCount', { count: progress.bookmarkedIds.length })}</span>
            </div>
          </div>
        </div>

        {/* Full-Width Corpus Quantitative Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-slate-200 py-5">
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {SYLLABUS_MODULES.length}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">{t('statModules')}</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {corpus.pastQuestionCards.length}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              {t('statPastQuestions', { rows: corpus.rows.length })}
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {corpus.figures.length}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">{t('statFigures')}</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {corpus.quizQuestions.length}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">{t('statQuizMcqs')}</p>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <label htmlFor="topic-search" className="sr-only">
              {t('searchTopicsLabel')}
            </label>
            <input
              id="topic-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchTopicsPlaceholder')}
              className="w-full min-h-[44px] pl-10 pr-9 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label={t('clearSearch')}
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label={t('filterExamAria')}
            className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto max-w-full overflow-x-auto"
          >
            {(
              [
                { id: 'all', label: t('examAll') },
                { id: 'tnpsc', label: t('examTnpsc') },
                { id: 'upsc', label: t('examUpsc') },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setExamFilter(opt.id)}
                className={`px-3 sm:px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  examFilter === opt.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Syllabus Modules Grid */}
      <section aria-label={t('navTopics')}>
        {filteredModules.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-slate-900">
              {t('noTopicsMatch', { query: searchQuery })}
            </p>
            <p className="text-sm text-slate-600">{t('noTopicsHint')}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setExamFilter('all');
              }}
              className="mt-2 px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#172E6E] cursor-pointer"
            >
              {t('resetFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredModules.map((mod) => {
              const loc = getLocalizedModule(mod, language);
              const stats = corpus.moduleStats[mod.id];
              const enrichment = getModuleTextbookEnrichment(mod.id);
              const mastery = calculateModuleMastery(corpus, mod.id, progress);

              return (
                <article
                  key={mod.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-slate-300 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                      <span className="font-mono font-medium text-[#1E3A8A] tabular-nums">
                        {mod.number} · {loc.syllabusTag}
                      </span>
                      <span className="font-mono tabular-nums shrink-0">{mod.eraRange}</span>
                    </div>

                    <div className="space-y-0.5">
                      <h2 className="font-display text-xl font-semibold text-slate-900 leading-snug">
                        {loc.title}
                      </h2>
                      {language !== 'en' && (
                        <p className="text-xs text-slate-400 font-medium">{mod.title}</p>
                      )}
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{loc.overview}</p>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 font-mono tabular-nums pt-1">
                      <span>{t('fullLessonsCount', { count: mod.lessons.length })}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t('textbookReadTimeShort', { minutes: enrichment.estimatedMinutes })}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t('pastQuestionsCount', { count: stats.questionCount })}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        TNPSC {stats.tnpscCount} / UPSC {stats.upscCount}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed">
                      <span className="font-medium text-slate-700">{t('highYieldFigures')}</span>
                      {stats.topFigures.map((fig) => tr(fig)).join(' · ')}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                        <span>{t('deckProgress')}</span>
                        <span className="font-mono">
                          {t('masteredFraction', {
                            mastered: mastery.mastered,
                            total: mastery.total,
                            percent: mastery.percent,
                          })}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#047857] rounded-full transition-all duration-300"
                          style={{ width: `${mastery.percent}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenChapter(mod.id)}
                        className="flex-1 min-h-[44px] px-4 py-2 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4 shrink-0" />
                        <span>{t('readStudyChapter')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSwipeModule(mod.id, examFilter)}
                        className="flex-1 min-h-[44px] px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                      >
                        <Layers className="w-4 h-4 shrink-0" />
                        <span>{t('swipeDeckBtn')}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Quick Practice Quiz Banner */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {t('quizBannerTitle', { count: corpus.quizQuestions.length })}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">{t('quizBannerBody')}</p>
        </div>
        <button
          type="button"
          onClick={() => onOpenQuiz('all')}
          className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{t('launchQuizBtn')}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
}
