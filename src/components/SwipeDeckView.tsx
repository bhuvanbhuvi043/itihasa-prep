import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'motion/react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  Loader2,
  RotateCcw,
  Search,
  Shuffle,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { SYLLABUS_MODULE_BY_ID, SYLLABUS_MODULES } from '../data/syllabusModules';
import { useLanguage } from '../i18n/LanguageContext';
import { useTranslatedTexts } from '../i18n/contentTranslator';
import { getLocalizedModule } from '../i18n/moduleTranslations';
import {
  filterSwipeDeck,
  type DeckFilterOptions,
  type ParsedCorpus,
} from '../utils/corpusParser';
import type {
  CardSourceMode,
  ExamQuestionCard,
  ExamTrack,
  QueueFilter,
  RevisionPass,
  StudyProgress,
  SyllabusModuleId,
} from '../types/study';

interface SwipeDeckViewProps {
  corpus: ParsedCorpus;
  progress: StudyProgress;
  initialModuleId: SyllabusModuleId | 'all';
  initialRawTopic: string | 'all';
  initialExamTrack: ExamTrack;
  onMarkMastered: (cardId: string) => void;
  onMarkReview: (cardId: string) => void;
  onToggleBookmark: (cardId: string) => void;
  onOpenChapter: (moduleId: SyllabusModuleId) => void;
}

const SWIPE_THRESHOLD = 100;

export function SwipeDeckView({
  corpus,
  progress,
  initialModuleId,
  initialRawTopic,
  initialExamTrack,
  onMarkMastered,
  onMarkReview,
  onToggleBookmark,
  onOpenChapter,
}: SwipeDeckViewProps) {
  const { language, t } = useLanguage();
  const [filters, setFilters] = useState<DeckFilterOptions>({
    moduleId: initialModuleId,
    rawTopic: initialRawTopic,
    examTrack: initialExamTrack,
    revisionPass: 'all',
    sourceMode: 'mixed',
    queueFilter: 'all',
    searchQuery: '',
  });
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [exitDirection, setExitDirection] = useState<'left' | 'right' | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  // Sync incoming module/topic props when navigated from Topics or Chapter
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      moduleId: initialModuleId,
      rawTopic: initialRawTopic,
      examTrack: initialExamTrack,
    }));
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [initialModuleId, initialRawTopic, initialExamTrack]);

  const rawTopicOptions = useMemo(() => {
    if (filters.moduleId === 'all') return corpus.rawTopics;
    return corpus.moduleStats[filters.moduleId]?.rawTopics ?? [];
  }, [corpus.moduleStats, corpus.rawTopics, filters.moduleId]);

  const deck = useMemo(() => {
    const filtered = filterSwipeDeck(corpus, filters, progress);
    if (shuffleSeed === 0) return filtered;
    const copy = [...filtered];
    // Deterministic Fisher-Yates shuffle seeded by shuffleSeed
    let s = shuffleSeed * 2654435761;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [corpus, filters, progress, shuffleSeed]);

  const safeIndex = deck.length > 0 ? Math.min(currentIndex, deck.length - 1) : 0;
  const activeCard: ExamQuestionCard | undefined = deck[safeIndex];

  // Translate active card + next 2 lookahead cards & sub-topics for instant swiping
  const swipeTranslatableTexts = useMemo(() => {
    const out: string[] = [];
    for (let offset = 0; offset < 3; offset++) {
      const idx = safeIndex + offset;
      const c = deck[idx];
      if (!c) continue;
      out.push(c.rawTopic, c.whatToStudy, c.studyAnswer, c.studyExplanation);
      if (c.examTrapNote) out.push(c.examTrapNote);
      for (const f of c.figures) out.push(f.name);
    }
    if (rawTopicOptions.length <= 15) {
      out.push(...rawTopicOptions);
    }
    return out;
  }, [deck, rawTopicOptions, safeIndex]);

  const { tr, isTranslating, translationError, retryTranslation } = useTranslatedTexts(
    swipeTranslatableTexts,
    language,
  );

  const masteredSet = useMemo(() => new Set(progress.masteredIds), [progress.masteredIds]);
  const reviewSet = useMemo(() => new Set(progress.reviewIds), [progress.reviewIds]);
  const bookmarkedSet = useMemo(() => new Set(progress.bookmarkedIds), [progress.bookmarkedIds]);

  const advanceCard = useCallback(
    (direction: 'left' | 'right', card: ExamQuestionCard) => {
      setExitDirection(direction);
      setIsFlipped(false);
      setSessionReviewed((n) => n + 1);

      if (direction === 'right') {
        onMarkMastered(card.id);
      } else {
        onMarkReview(card.id);
      }

      // Advance index if staying in queue; if queue filter removes card, keep index clamped
      setCurrentIndex((prev) => {
        if (filters.queueFilter === 'unmastered' && direction === 'right') {
          return prev;
        }
        if (filters.queueFilter === 'review' && direction === 'right') {
          return prev;
        }
        return prev + 1 < deck.length ? prev + 1 : 0;
      });
    },
    [deck.length, filters.queueFilter, onMarkMastered, onMarkReview]
  );

  const handlePrevious = useCallback(() => {
    if (deck.length === 0) return;
    setExitDirection(null);
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : deck.length - 1));
  }, [deck.length]);

  // Keyboard shortcuts for desktop rapid revision
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (!activeCard) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        advanceCard('right', activeCard);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        advanceCard('left', activeCard);
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        onToggleBookmark(activeCard.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCard, advanceCard, onToggleBookmark]);

  const updateFilter = <K extends keyof DeckFilterOptions>(key: K, value: DeckFilterOptions[K]) => {
    setFilters((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'moduleId') {
        next.rawTopic = 'all';
      }
      return next;
    });
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const resetFilters = () => {
    setFilters({
      moduleId: 'all',
      rawTopic: 'all',
      examTrack: 'all',
      revisionPass: 'all',
      sourceMode: 'mixed',
      queueFilter: 'all',
      searchQuery: '',
    });
    setShuffleSeed(0);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const activeModule = activeCard ? SYLLABUS_MODULE_BY_ID[activeCard.moduleId] : null;
  const activeLocalizedModule = activeModule ? getLocalizedModule(activeModule, language) : null;
  const selectedFilterModuleTitle =
    filters.moduleId === 'all'
      ? null
      : getLocalizedModule(SYLLABUS_MODULE_BY_ID[filters.moduleId], language).shortTitle;
  const deckMasteredCount = useMemo(
    () => deck.filter((c) => masteredSet.has(c.id)).length,
    [deck, masteredSet]
  );

  const filterPanelContent = (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="swipe-module-select" className="block text-xs font-medium text-slate-700">
          {t('syllabusTopicLabel')}
        </label>
        <select
          id="swipe-module-select"
          value={filters.moduleId}
          onChange={(e) => updateFilter('moduleId', e.target.value as SyllabusModuleId | 'all')}
          className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:border-[#1E3A8A] focus:outline-none"
        >
          <option value="all">
            {t('allTenSyllabusModulesOption', { count: corpus.allCards.length })}
          </option>
          {SYLLABUS_MODULES.map((m) => {
            const loc = getLocalizedModule(m, language);
            const count = corpus.moduleStats[m.id].questionCount + corpus.moduleStats[m.id].conceptCount;
            return (
              <option key={m.id} value={m.id}>
                {m.number}. {loc.shortTitle} ({count})
              </option>
            );
          })}
        </select>
      </div>

      {rawTopicOptions.length > 1 && (
        <div className="space-y-1.5">
          <label htmlFor="swipe-rawtopic-select" className="block text-xs font-medium text-slate-700">
            {t('specificSubTopicLabel')}
          </label>
          <select
            id="swipe-rawtopic-select"
            value={filters.rawTopic}
            onChange={(e) => updateFilter('rawTopic', e.target.value)}
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:border-[#1E3A8A] focus:outline-none"
          >
            <option value="all">{t('allSubTopicsOption')}</option>
            {rawTopicOptions.map((rt) => (
              <option key={rt} value={rt}>
                {tr(rt)}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="space-y-1.5">
        <span className="block text-xs font-medium text-slate-700">{t('cardSourceLabel')}</span>
        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              { id: 'mixed', label: t('sourceAllCards') },
              { id: 'concepts', label: t('sourceConcepts') },
              { id: 'past-questions', label: t('sourcePastQs') },
            ] as { id: CardSourceMode; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => updateFilter('sourceMode', item.id)}
              className={`min-h-[36px] px-1.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors truncate cursor-pointer ${
                filters.sourceMode === item.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="block text-xs font-medium text-slate-700">{t('examTrackLabel')}</span>
        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              { id: 'all', label: t('trackAllShort') },
              { id: 'tnpsc', label: 'TNPSC' },
              { id: 'upsc', label: 'UPSC' },
            ] as { id: ExamTrack; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => updateFilter('examTrack', item.id)}
              className={`min-h-[36px] px-1.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors truncate cursor-pointer ${
                filters.examTrack === item.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="block text-xs font-medium text-slate-700">{t('revisionPassLabel')}</span>
        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              { id: 'all', label: t('passFullDeck') },
              { id: 'first-pass', label: t('passFirstPass') },
              { id: 'traps', label: t('passHasTraps') },
            ] as { id: RevisionPass; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => updateFilter('revisionPass', item.id)}
              className={`min-h-[36px] px-1.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors truncate cursor-pointer ${
                filters.revisionPass === item.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="block text-xs font-medium text-slate-700">{t('studyQueueLabel')}</span>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              { id: 'all', label: t('queueAllMatching') },
              { id: 'unmastered', label: t('queueUnmastered') },
              { id: 'review', label: t('queueReview', { count: progress.reviewIds.length }) },
              { id: 'bookmarked', label: t('queueSaved', { count: progress.bookmarkedIds.length }) },
            ] as { id: QueueFilter; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => updateFilter('queueFilter', item.id)}
              className={`min-h-[38px] px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors truncate cursor-pointer ${
                filters.queueFilter === item.id
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="swipe-search" className="block text-xs font-medium text-slate-700">
          {t('keywordSearchLabel')}
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="swipe-search"
            type="search"
            value={filters.searchQuery}
            onChange={(e) => updateFilter('searchQuery', e.target.value)}
            placeholder={t('keywordSearchPlaceholder')}
            className="w-full min-h-[40px] pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={() => {
            setShuffleSeed((s) => s + 1);
            setCurrentIndex(0);
            setIsFlipped(false);
          }}
          className="flex-1 min-h-[40px] px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5 shrink-0" />
          <span>{t('shuffleBtn')}</span>
        </button>
        <button
          type="button"
          onClick={resetFilters}
          className="flex-1 min-h-[40px] px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
        >
          {t('resetFilters')}
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-9">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-3 sm:mb-6">
        <div className="space-y-1">
          <p className="hidden sm:block font-mono text-xs text-[#1E3A8A] tabular-nums">
            {t('swipeEyebrow')}
          </p>
          <div className="flex items-baseline justify-between gap-2">
            <h1 className="font-display text-xl sm:text-3xl font-semibold text-slate-900">
              {selectedFilterModuleTitle
                ? t('swipeDeckTitleModule', { title: selectedFilterModuleTitle })
                : t('swipeDeckTitleAll')}
            </h1>
            <span className="sm:hidden text-xs font-mono text-slate-600 tabular-nums shrink-0">
              {deck.length > 0 ? `${safeIndex + 1}/${deck.length}` : '0'} ·{' '}
              <span className="text-[#047857] font-medium">
                {t('mobileDoneCount', { count: deckMasteredCount })}
              </span>
            </span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          <div className="text-xs font-mono text-slate-600 tabular-nums">
            {deck.length > 0
              ? t('cardCounter', { current: safeIndex + 1, total: deck.length })
              : t('zeroCards')}{' '}
            ·{' '}
            <span className="text-[#047857] font-medium">
              {t('masteredCountShort', { count: deckMasteredCount })}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden min-h-[42px] px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-200 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{t('filtersBtn')}</span>
          </button>
        </div>
      </div>

      {/* Compact Single-Row Topic Picker + Filters Trigger on Mobile */}
      <div className="lg:hidden flex items-center gap-2 mb-3.5">
        <label htmlFor="mobile-quick-topic" className="sr-only">
          {t('chooseTopicLabel')}
        </label>
        <select
          id="mobile-quick-topic"
          value={filters.moduleId}
          onChange={(e) => updateFilter('moduleId', e.target.value as SyllabusModuleId | 'all')}
          className="flex-1 min-w-0 min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 truncate"
        >
          <option value="all">{t('allTenModulesOption', { count: corpus.allCards.length })}</option>
          {SYLLABUS_MODULES.map((m) => {
            const loc = getLocalizedModule(m, language);
            return (
              <option key={m.id} value={m.id}>
                {m.number}. {loc.shortTitle}
              </option>
            );
          })}
        </select>
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          aria-label={t('openDeckFiltersAria')}
          className="min-h-[42px] px-3 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-200 rounded-lg inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>{t('filtersBtn')}</span>
        </button>
      </div>

      {/* Main Two-Zone Desktop Study Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left/Center: Interactive Swipe Card Stage */}
        <section aria-label={t('navSwipe')} className="lg:col-span-8 space-y-3.5 sm:space-y-5">
          {!activeCard ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-4">
              <h2 className="font-display text-xl font-semibold text-slate-900">
                {t('noCardsTitle')}
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                {filters.queueFilter === 'unmastered' ? t('noCardsUnmastered') : t('noCardsDefault')}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg cursor-pointer"
              >
                {t('resetDeckFilters')}
              </button>
            </div>
          ) : (
            <>
              {/* Subtle translation indicator for Tamil/Hindi swipe cards */}
              {language !== 'en' && (isTranslating || translationError) && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg border px-3.5 py-2 flex items-center justify-between gap-2 text-xs ${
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
                      className="px-2.5 py-1 text-xs font-semibold text-white bg-[#1E3A8A] rounded-md cursor-pointer"
                    >
                      {t('retryTranslationBtn')}
                    </button>
                  )}
                </div>
              )}

              {/* Draggable Card Stack Container */}
              <div className="relative min-h-[296px] sm:min-h-[440px]" data-testid="swipe-stage">
                {/* Subtle next card silhouette behind active card */}
                {deck.length > 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-3 top-3 bottom-0 bg-slate-100/90 border border-slate-200 rounded-2xl pointer-events-none"
                  />
                )}

                <AnimatePresence mode="wait" custom={exitDirection}>
                  <SwipeableCard
                    key={`${activeCard.id}-${safeIndex}`}
                    card={activeCard}
                    moduleTitle={activeLocalizedModule?.title ?? tr(activeCard.rawTopic)}
                    tr={tr}
                    isFlipped={isFlipped}
                    isMastered={masteredSet.has(activeCard.id)}
                    isInReview={reviewSet.has(activeCard.id)}
                    isBookmarked={bookmarkedSet.has(activeCard.id)}
                    exitDirection={exitDirection}
                    onFlip={() => setIsFlipped((f) => !f)}
                    onSwipe={(dir) => advanceCard(dir, activeCard)}
                    onToggleBookmark={() => onToggleBookmark(activeCard.id)}
                    onOpenChapter={() => onOpenChapter(activeCard.moduleId)}
                  />
                </AnimatePresence>
              </div>

              {/* Action Control Dock (Thumb-Zone Friendly, Zero-Clip Mobile Grid) */}
              <div
                data-testid="swipe-action-dock"
                className="bg-white border border-slate-200 rounded-xl p-3 sm:p-4 grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-2.5"
              >
                <div className="col-span-2 flex items-center gap-2 sm:contents">
                  <button
                    type="button"
                    onClick={handlePrevious}
                    aria-label={t('prevCardAria')}
                    className="sm:order-1 sm:mr-auto min-h-[44px] min-w-[44px] px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">{t('prevBtn')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsFlipped((f) => !f)}
                    className="flex-1 sm:flex-initial sm:order-3 min-h-[44px] px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg whitespace-nowrap cursor-pointer"
                  >
                    {isFlipped ? t('showQuestionBtn') : t('revealAnswerBtn')}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => advanceCard('left', activeCard)}
                  className="sm:order-2 min-h-[44px] px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-[#B91C1C] bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  <span>{t('reviewAgainBtn')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => advanceCard('right', activeCard)}
                  className="sm:order-4 min-h-[44px] px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-[#047857] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{t('masteredBtn')}</span>
                </button>
              </div>

              {/* Quiet Keyboard & Progress Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 px-1">
                <span className="hidden sm:inline">{t('keyboardShortcuts')}</span>
                <span className="font-mono tabular-nums">
                  {t('sessionSwiped', { count: sessionReviewed })}
                </span>
              </div>
            </>
          )}
        </section>

        {/* Right Desktop Controls & Deck Filter Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {t('deckControlsTitle')}
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {t('cardsCountLabel', { count: deck.length })}
              </span>
            </div>
            {filterPanelContent}
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Sheet Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('openDeckFiltersAria')}
          className="lg:hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-full max-h-[82vh] overflow-y-auto bg-white rounded-t-3xl p-6 pb-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto" />
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {t('filterStudyDeckTitle', { count: deck.length })}
              </h2>
              <button
                type="button"
                aria-label={t('closeFiltersAria')}
                onClick={() => setMobileFiltersOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanelContent}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full min-h-[46px] text-sm font-medium text-white bg-[#1E3A8A] rounded-xl cursor-pointer"
            >
              {t('applyFiltersBtn')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface SwipeableCardProps {
  card: ExamQuestionCard;
  moduleTitle: string;
  tr: (text: string) => string;
  isFlipped: boolean;
  isMastered: boolean;
  isInReview: boolean;
  isBookmarked: boolean;
  exitDirection: 'left' | 'right' | null;
  onFlip: () => void;
  onSwipe: (dir: 'left' | 'right') => void;
  onToggleBookmark: () => void;
  onOpenChapter: () => void;
}

function SwipeableCard({
  card,
  moduleTitle,
  tr,
  isFlipped,
  isMastered,
  isInReview,
  isBookmarked,
  exitDirection,
  onFlip,
  onSwipe,
  onToggleBookmark,
  onOpenChapter,
}: SwipeableCardProps) {
  const { t, tRole } = useLanguage();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-8, 0, 8]);
  const rightStampOpacity = useTransform(x, [35, 110], [0, 1]);
  const leftStampOpacity = useTransform(x, [-110, -35], [1, 0]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 500) {
      onSwipe('right');
    } else if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -500) {
      onSwipe('left');
    }
  };

  return (
    <motion.div
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragEnd={handleDragEnd}
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{
        opacity: 0,
        x: exitDirection === 'right' ? 280 : exitDirection === 'left' ? -280 : 0,
        transition: { duration: 0.18 },
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      className="relative bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 min-h-[296px] sm:min-h-[440px] flex flex-col justify-between gap-4 sm:gap-6 cursor-grab active:cursor-grabbing select-none shadow-xs"
    >
      {/* Drag Direction Feedback Stamps (Dual-Coded: Text + Icon) */}
      <motion.div
        style={{ opacity: rightStampOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-6 z-10 px-3 py-1.5 rounded-lg border-2 border-[#047857] bg-emerald-50 text-[#047857] font-semibold text-xs inline-flex items-center gap-1.5"
      >
        <Check className="w-4 h-4" />
        <span>{t('stampMastered')}</span>
      </motion.div>

      <motion.div
        style={{ opacity: leftStampOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute top-6 left-6 z-10 px-3 py-1.5 rounded-lg border-2 border-[#B91C1C] bg-red-50 text-[#B91C1C] font-semibold text-xs inline-flex items-center gap-1.5"
      >
        <RotateCcw className="w-4 h-4" />
        <span>{t('stampReviewAgain')}</span>
      </motion.div>

      {/* Card Header Metadata (Clean Unboxed Typography) */}
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono text-slate-500 tabular-nums">
            <span className="font-semibold text-[#1E3A8A]">
              {card.cardKind === 'concept' ? t('coreSyllabusConcept') : `${card.exam} · ${card.year}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {card.cardKind === 'concept' && card.questionNo.startsWith('Module ')
                ? t('modulePrefix', { number: card.questionNo.replace('Module ', '') })
                : card.questionNo}
            </span>
            {card.isFirstPass && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#047857]">{t('firstPassBadge')}</span>
              </>
            )}
          </div>
          <p className="text-xs text-slate-500 truncate">
            {moduleTitle} / {tr(card.rawTopic)}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {isMastered && (
            <span className="text-xs font-medium text-[#047857] mr-2 inline-flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> {t('statusMastered')}
            </span>
          )}
          {!isMastered && isInReview && (
            <span className="text-xs font-medium text-[#B91C1C] mr-2 inline-flex items-center gap-1">
              <RotateCcw className="w-3.5 h-3.5" /> {t('statusInReview')}
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark();
            }}
            aria-label={isBookmarked ? t('removeBookmarkAria') : t('bookmarkCardAria')}
            aria-pressed={isBookmarked}
            className={`min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              isBookmarked
                ? 'text-[#1E3A8A] bg-blue-50'
                : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* Card Body: Front (Active Recall) OR Back (End-to-End Study Answer) */}
      <div className="flex-1 flex flex-col justify-center space-y-5">
        {!isFlipped ? (
          <>
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-slate-500">
                {card.cardKind === 'concept' ? t('activeRecallPrompt') : t('examPromptLabel')}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 leading-snug">
                {tr(card.whatToStudy)}
              </h2>
            </div>

            {card.figures.length > 0 && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <p className="text-xs font-medium text-slate-600">
                  {card.cardKind === 'concept'
                    ? t('keyPersonalitiesInvolved')
                    : t('namesInQuestion', { count: card.figures.length })}
                </p>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {card.figures.map((f) => tr(f.name)).join(' · ')}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={onFlip}
              className="self-start text-sm font-medium text-[#1E3A8A] hover:underline cursor-pointer py-1 text-left"
            >
              <span className="sm:hidden">{t('tapRevealMobile')}</span>
              <span className="hidden sm:inline">{t('tapRevealDesktop')}</span>
            </button>
          </>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#047857]">{t('verifiedStudyAnswer')}</p>
              <p className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
                {tr(card.studyAnswer)}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-500">{t('completeHistoricalContext')}</p>
              <p className="text-[15px] text-slate-700 leading-relaxed">{tr(card.studyExplanation)}</p>
            </div>

            {card.examTrapNote && (
              <div className="bg-red-50/70 border border-red-200 rounded-lg p-3.5 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                  {tr(card.examTrapNote)}
                </p>
              </div>
            )}

            {card.cardKind === 'past-question' && card.figures.length > 0 && (
              <div className="pt-3 border-t border-slate-100 space-y-1.5">
                <p className="text-xs font-medium text-slate-500">{t('examRoleBreakdown')}</p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-700">
                  {card.figures.map((f, i) => (
                    <span key={`${f.name}-${i}`}>
                      <strong className="font-medium text-slate-900">{tr(f.name)}</strong>{' '}
                      <span className="text-slate-500">({tRole(f.role)})</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 text-xs">
        <span className="text-slate-500">
          {isFlipped ? t('answerRevealed') : t('dragCardHint')}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenChapter();
          }}
          className="inline-flex items-center gap-1.5 font-medium text-[#1E3A8A] hover:underline cursor-pointer shrink-0"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{t('readFullChapter')}</span>
        </button>
      </div>
    </motion.div>
  );
}
