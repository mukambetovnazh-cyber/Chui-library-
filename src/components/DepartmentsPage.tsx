import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import type { Language, PageId } from '../types';
import { DEPARTMENTS, UI_TEXT } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface DepartmentsPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function DepartmentsPage({ lang, onNavigate }: DepartmentsPageProps) {
  const d = UI_TEXT.departmentsSection[lang];
  const contacts = UI_TEXT.contactsPage[lang];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="max-w-3xl space-y-3 border-b border-slate-200 pb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
          {d.heading}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">{d.subtitle}</p>
      </div>

      <div className="space-y-8">
        {DEPARTMENTS.map((dept, index) => (
          <motion.article
            key={dept.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="bg-white rounded-lg border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-slate-100">
              <ResilientImage
                src={dept.image}
                alt={dept.title[lang]}
                aspectClass="aspect-[4/3]"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium text-teal-700">
                  {dept.subtitle[lang]}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                  {dept.title[lang]}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {dept.description[lang]}
                </p>
                <p className="text-xs text-slate-500 pt-1">
                  {dept.highlights[lang].join(' · ')}
                </p>
              </div>

              <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(dept.id === 'manas-ordo' ? 'events' : 'courses')
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#13315C] rounded-md transition-colors"
                >
                  <span>{dept.ctaLabel[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {dept.instagramUrl && dept.instagramLabel && (
                  <a
                    href={dept.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-700 border border-teal-200 bg-teal-50/70 hover:bg-teal-100/70 rounded-md transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>{dept.instagramLabel[lang]}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                {dept.id === 'children' && (
                  <a
                    href="https://www.instagram.com/kant_library/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>{contacts.igLibrary}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
