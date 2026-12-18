import { BookOpen, CheckSquare, Globe, Layers, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS, type TranslationKey } from '../i18n/translations';
import type { AppView } from '../types/study';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onStartSwiping: () => void;
}

const NAV_ITEMS: {
  id: AppView;
  labelKey: TranslationKey;
  mobileKey: TranslationKey;
  icon: typeof BookOpen;
}[] = [
  { id: 'topics', labelKey: 'navTopics', mobileKey: 'navTopicsMobile', icon: BookOpen },
  { id: 'swipe', labelKey: 'navSwipe', mobileKey: 'navSwipeMobile', icon: Layers },
  { id: 'quiz', labelKey: 'navQuiz', mobileKey: 'navQuizMobile', icon: CheckSquare },
  { id: 'figures', labelKey: 'navFigures', mobileKey: 'navFiguresMobile', icon: Users },
];

export function TopBar({ activeView, onNavigate, onStartSwiping }: TopBarProps) {
  const { language, setLanguage, t } = useLanguage();

  const isNavActive = (id: AppView) =>
    activeView === id || (id === 'topics' && activeView === 'chapter');

  return (
    <>
      <header className="sticky top-0 z-40 h-[52px] md:h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-1.5 sm:gap-5 lg:gap-8">
          {/* Left Zone: Brand */}
          <button
            type="button"
            onClick={() => onNavigate('topics')}
            className="font-display text-[15px] sm:text-lg md:text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E3A8A] transition-colors"
          >
            {t('brandName')}
          </button>

          {/* Center Zone: Primary Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-7">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#1E3A8A] border-[#1E3A8A]'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {t(item.labelKey)}
                </button>
              );
            })}
          </nav>

          {/* Right Zone: Language Switcher (EN primary, Tamil, Hindi) + Primary Action */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label={t('languageGroupLabel')}
              data-testid="language-switcher"
              className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80"
            >
              <Globe
                aria-hidden="true"
                className="hidden lg:block w-3.5 h-3.5 text-slate-500 ml-2 mr-1 shrink-0"
              />
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    aria-pressed={active}
                    title={
                      opt.isPrimary
                        ? `${opt.nativeLabel} (Primary)`
                        : `${opt.nativeLabel} (${opt.englishName})`
                    }
                    className={`min-h-[34px] px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#1E3A8A] shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onStartSwiping}
              className="px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] sm:min-h-[40px]"
            >
              <span className="sm:hidden">{t('ctaStartSwipingMobile')}</span>
              <span className="hidden sm:inline">{t('ctaStartSwiping')}</span>
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-[58px] bg-white/95 backdrop-blur-sm border-t border-slate-200 grid grid-cols-4 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isNavActive(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`min-h-[48px] px-1 flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                active ? 'text-[#1E3A8A] font-semibold' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" strokeWidth={active ? 2.2 : 1.75} />
              <span className="text-[10.5px] leading-none whitespace-nowrap truncate max-w-full">
                {t(item.mobileKey)}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
