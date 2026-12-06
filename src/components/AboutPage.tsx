import { ArrowRight, Edit3 } from 'lucide-react';
import type { EditableLibrarySettings, Language, PageId } from '../types';
import { UI_TEXT } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface AboutPageProps {
  lang: Language;
  settings: EditableLibrarySettings;
  onNavigate: (page: PageId) => void;
  onOpenSettingsModal: () => void;
}

export function AboutPage({
  lang,
  settings,
  onNavigate,
  onOpenSettingsModal,
}: AboutPageProps) {
  const a = UI_TEXT.about[lang];
  const h = UI_TEXT.hero[lang];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch border-b border-slate-200 pb-12">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-teal-700">
              {h.kicker}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight [text-wrap:balance]">
              {a.heading}
            </h1>
            <p className="text-base text-slate-700 leading-relaxed font-medium">
              {a.lead}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {a.body1}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {a.body2}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('departments')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#13315C] rounded-md transition-colors"
            >
              <span>{h.btnDepartments}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-teal-700 border border-teal-200 bg-teal-50/70 hover:bg-teal-100/60 rounded-md transition-colors"
            >
              {UI_TEXT.nav[lang].catalog}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-lg overflow-hidden border border-slate-200 aspect-[4/3] lg:aspect-auto">
          <ResilientImage
            src="/src/assets/images/hero_chuy_library_1796286139671.jpg"
            alt={h.title}
            aspectClass="aspect-[4/3]"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Pillars */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
          {a.pillarsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {a.pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="p-6 rounded-lg bg-white border border-slate-200 space-y-3"
            >
              <span className="font-mono text-xs text-teal-700 font-medium tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editable Official Figures */}
      <section className="p-6 sm:p-8 rounded-lg bg-slate-100 border border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">
              {a.editableStatsTitle}
            </h2>
            <p className="text-xs text-slate-600">{a.editableStatsHint}</p>
          </div>
          <button
            type="button"
            onClick={onOpenSettingsModal}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{a.editFieldsBtn}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-md bg-white border border-slate-200">
            <p className="text-xs text-slate-500">{a.statBooks}</p>
            <p className="mt-1.5 text-base font-semibold text-[#0B1F3A] tabular-nums">
              {settings.bookFundTotal || a.notSpecified}
            </p>
          </div>
          <div className="p-4 rounded-md bg-white border border-slate-200">
            <p className="text-xs text-slate-500">{a.statReaders}</p>
            <p className="mt-1.5 text-base font-semibold text-[#0B1F3A] tabular-nums">
              {settings.annualReaders || a.notSpecified}
            </p>
          </div>
          <div className="p-4 rounded-md bg-white border border-slate-200">
            <p className="text-xs text-slate-500">{a.statRooms}</p>
            <p className="mt-1.5 text-base font-semibold text-[#0B1F3A] tabular-nums">
              {settings.readingRoomsCount || a.notSpecified}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
