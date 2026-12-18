import { useMemo, useState } from 'react';
import { BookOpen, Loader2, Search, X } from 'lucide-react';
import { SYLLABUS_MODULE_BY_ID, SYLLABUS_MODULES } from '../data/syllabusModules';
import { useLanguage } from '../i18n/LanguageContext';
import { useTranslatedTexts } from '../i18n/contentTranslator';
import { getLocalizedModule } from '../i18n/moduleTranslations';
import type { ParsedCorpus } from '../utils/corpusParser';
import type { FigureRecord, SyllabusModuleId } from '../types/study';

interface FiguresViewProps {
  corpus: ParsedCorpus;
  onOpenChapter: (moduleId: SyllabusModuleId) => void;
}

export function FiguresView({ corpus, onOpenChapter }: FiguresViewProps) {
  const { language, t, tRole } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<SyllabusModuleId | 'all'>('all');
  const [firstPassOnly, setFirstPassOnly] = useState(false);
  const [selectedName, setSelectedName] = useState<string>(corpus.figures[0]?.normalizedName ?? '');

  const filteredFigures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return corpus.figures.filter((fig) => {
      if (moduleFilter !== 'all' && !fig.moduleIds.includes(moduleFilter)) return false;
      if (firstPassOnly && fig.firstPassCount === 0) return false;
      if (!q) return true;
      const hay = `${fig.displayName} ${fig.variants.join(' ')} ${fig.bio.roleTitle} ${fig.bio.worksOrTitles ?? ''} ${fig.appearances.map((a) => a.whatToStudy).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [corpus.figures, firstPassOnly, moduleFilter, searchQuery]);

  const activeFigure: FigureRecord | undefined = useMemo(() => {
    return (
      filteredFigures.find((f) => f.normalizedName === selectedName) ??
      filteredFigures[0]
    );
  }, [filteredFigures, selectedName]);

  // Translate active dossier first, plus top 25 visible directory entries
  const figureTranslatableTexts = useMemo(() => {
    const out: string[] = [];
    if (activeFigure) {
      out.push(
        activeFigure.displayName,
        activeFigure.bio.era,
        activeFigure.bio.roleTitle,
        ...activeFigure.bio.keyFacts,
        activeFigure.bio.examTip,
      );
      if (activeFigure.bio.worksOrTitles) {
        out.push(activeFigure.bio.worksOrTitles);
      }
      for (const row of activeFigure.appearances) {
        out.push(row.whatToStudy);
      }
    }
    for (const fig of filteredFigures.slice(0, 25)) {
      out.push(fig.displayName, fig.bio.roleTitle);
    }
    return out;
  }, [activeFigure, filteredFigures]);

  const { tr, isTranslating, translationError, retryTranslation } = useTranslatedTexts(
    figureTranslatableTexts,
    language,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
      <div className="space-y-2">
        <p className="font-mono text-xs text-[#1E3A8A] tabular-nums">
          {t('figuresEyebrow', { count: corpus.figures.length })}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
          {t('figuresHeading')}
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">{t('figuresSubtitle')}</p>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <label htmlFor="figures-search" className="sr-only">
            {t('searchFiguresLabel')}
          </label>
          <input
            id="figures-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchFiguresPlaceholder')}
            className="w-full min-h-[44px] pl-10 pr-9 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label={t('clearFigureSearch')}
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <select
          aria-label={t('filterFiguresModuleAria')}
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value as SyllabusModuleId | 'all')}
          className="min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
        >
          <option value="all">{t('allTenModulesSimple')}</option>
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
          onClick={() => setFirstPassOnly((prev) => !prev)}
          aria-pressed={firstPassOnly}
          className={`min-h-[44px] px-4 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
            firstPassOnly
              ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          {t('firstPassAnswersOnly')}
        </button>
      </div>

      {/* Split Master-Detail Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <section
          aria-label={t('navFigures')}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
            <span>{t('showingFigures', { count: filteredFigures.length })}</span>
            <span>{t('appearancesHeader')}</span>
          </div>

          {filteredFigures.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm font-medium text-slate-900">{t('noFiguresMatch')}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setModuleFilter('all');
                  setFirstPassOnly(false);
                }}
                className="text-xs font-medium text-[#1E3A8A] hover:underline cursor-pointer"
              >
                {t('resetFiltersLower')}
              </button>
            </div>
          ) : (
            <div className="max-h-[560px] overflow-y-auto divide-y divide-slate-100">
              {filteredFigures.slice(0, 150).map((fig) => {
                const isSelected = activeFigure?.normalizedName === fig.normalizedName;
                return (
                  <button
                    key={fig.normalizedName}
                    type="button"
                    onClick={() => setSelectedName(fig.normalizedName)}
                    className={`w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#1E3A8A]/6' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-semibold truncate ${
                          isSelected ? 'text-[#1E3A8A]' : 'text-slate-900'
                        }`}
                      >
                        {tr(fig.displayName)}
                      </p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {tr(fig.bio.roleTitle)}
                      </p>
                    </div>
                    <div className="text-right shrink-0 font-mono tabular-nums">
                      <p className="text-sm font-semibold text-slate-900">{fig.totalAppearances}×</p>
                      <p className="text-[11px] text-[#047857]">
                        {t('directCountShort', { count: fig.firstPassCount })}
                      </p>
                    </div>
                  </button>
                );
              })}
              {filteredFigures.length > 150 && (
                <p className="p-3 text-center text-xs text-slate-500">{t('showingTop150')}</p>
              )}
            </div>
          )}
        </section>

        {/* Right Detail Dossier */}
        <section aria-label={t('endToEndStudyNotes')} className="lg:col-span-7">
          {activeFigure ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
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

              <div className="space-y-2 border-b border-slate-100 pb-5">
                <p className="font-mono text-xs text-[#1E3A8A] tabular-nums">
                  {t('examRecordsSummary', {
                    era: tr(activeFigure.bio.era),
                    total: activeFigure.totalAppearances,
                    tnpsc: activeFigure.tnpscCount,
                    upsc: activeFigure.upscCount,
                  })}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
                  {tr(activeFigure.displayName)}
                </h2>
                {language !== 'en' && (
                  <p className="text-xs text-slate-400">{activeFigure.displayName}</p>
                )}
                <p className="text-sm font-medium text-slate-700">{tr(activeFigure.bio.roleTitle)}</p>
                {activeFigure.bio.worksOrTitles && (
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    <span className="font-semibold text-slate-800">{t('keyWorksAndTitles')}</span>
                    {tr(activeFigure.bio.worksOrTitles)}
                  </p>
                )}
              </div>

              {/* Role Stats */}
              <div className="grid grid-cols-3 gap-4 py-3 border-b border-slate-100 font-mono tabular-nums">
                <div>
                  <p className="text-lg font-semibold text-[#047857]">{activeFigure.firstPassCount}</p>
                  <p className="text-xs text-slate-500 font-sans">{t('directAnswerStat')}</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-[#B91C1C]">{activeFigure.distractorCount}</p>
                  <p className="text-xs text-slate-500 font-sans">{t('distractorFalseStat')}</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-900">
                    {activeFigure.years.length > 1
                      ? `${activeFigure.years[activeFigure.years.length - 1]}–${activeFigure.years[0]}`
                      : activeFigure.years[0] ?? '—'}
                  </p>
                  <p className="text-xs text-slate-500 font-sans">{t('examSpanStat')}</p>
                </div>
              </div>

              {/* Key Study Facts */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">{t('endToEndStudyNotes')}</h3>
                <ul className="space-y-2">
                  {activeFigure.bio.keyFacts.map((fact, idx) => (
                    <li key={idx} className="text-sm text-slate-700 leading-relaxed pl-4 relative">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-slate-400"
                      />
                      {tr(fact)}
                    </li>
                  ))}
                </ul>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs sm:text-sm text-slate-700">
                  <span className="font-semibold text-[#1E3A8A]">{t('examStrategyLabel')}</span>
                  {tr(activeFigure.bio.examTip)}
                </div>
              </div>

              {/* Related Syllabus Modules */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {activeFigure.moduleIds.map((mId) => {
                  const mod = SYLLABUS_MODULE_BY_ID[mId];
                  const loc = getLocalizedModule(mod, language);
                  return (
                    <button
                      key={mId}
                      type="button"
                      onClick={() => onOpenChapter(mId)}
                      className="min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#1E3A8A] bg-blue-50 hover:bg-blue-100 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>{t('openModuleChapterBtn', { title: loc.shortTitle })}</span>
                    </button>
                  );
                })}
              </div>

              {/* Complete Appearance Log */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h3 className="text-sm font-semibold text-slate-900">
                  {t('everyAppearanceTitle', { count: activeFigure.appearances.length })}
                </h3>
                <div className="divide-y divide-slate-100 max-h-[320px] overflow-y-auto pr-1">
                  {activeFigure.appearances.map((row) => (
                    <div key={row.id} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono tabular-nums text-slate-500">
                        <span className="font-medium text-slate-900">{row.exam}</span>
                        <span aria-hidden="true">·</span>
                        <span>{row.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{row.questionNo}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            row.isFirstPass
                              ? 'text-[#047857] font-medium'
                              : row.isTrap
                                ? 'text-[#B91C1C]'
                                : 'text-slate-600'
                          }
                        >
                          {tRole(row.role)}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700">{tr(row.whatToStudy)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
              {t('selectFigureEmpty')}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
