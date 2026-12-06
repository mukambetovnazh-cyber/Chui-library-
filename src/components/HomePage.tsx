import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Edit3,
  GraduationCap,
  Instagram,
  MapPin,
  Phone,
} from 'lucide-react';
import type {
  CourseItem,
  EditableLibrarySettings,
  EventItem,
  Language,
  PageId,
} from '../types';
import { DEPARTMENTS, EVENT_CATEGORY_LABELS, UI_TEXT } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface HomePageProps {
  lang: Language;
  courses: CourseItem[];
  events: EventItem[];
  settings: EditableLibrarySettings;
  onNavigate: (page: PageId) => void;
  onOpenSettingsModal: () => void;
}

export function HomePage({
  lang,
  courses,
  events,
  settings,
  onNavigate,
  onOpenSettingsModal,
}: HomePageProps) {
  const h = UI_TEXT.hero[lang];
  const a = UI_TEXT.about[lang];
  const d = UI_TEXT.departmentsSection[lang];
  const brand = UI_TEXT.brand[lang];

  return (
    <div>
      {/* 1. Welcome Hero Banner */}
      <section className="bg-[#0B1F3A] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Copy & 5 Requested Navigation Buttons */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-medium tracking-wider text-teal-300">
                  {h.kicker}
                </p>
                <div className="space-y-2">
                  <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.12] [text-wrap:balance]">
                    {h.title}
                  </h1>
                  <p className="text-base sm:text-lg font-medium text-teal-200 tracking-tight">
                    {brand.english}
                  </p>
                </div>
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl font-medium">
                  {h.subtitle}
                </p>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  {h.welcome}
                </p>
              </div>

              {/* 5 Action Navigation Buttons requested by prompt */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-md transition-colors whitespace-nowrap"
                >
                  <span>{h.btnAbout}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('departments')}
                  className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-md transition-colors whitespace-nowrap"
                >
                  {h.btnDepartments}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-md transition-colors whitespace-nowrap"
                >
                  {h.btnCourses}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('events')}
                  className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-md transition-colors whitespace-nowrap"
                >
                  {h.btnEvents}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contacts')}
                  className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-teal-200 hover:text-white border border-teal-400/40 hover:border-teal-300 rounded-md transition-colors whitespace-nowrap"
                >
                  {h.btnContacts}
                </button>
              </div>
            </div>

            {/* Multi-photo Welcome Collage (Library, Books, Youth, Events) */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-3 min-h-[340px]">
              <div className="col-span-12 rounded-lg overflow-hidden border border-white/15 aspect-[16/9]">
                <ResilientImage
                  src="/src/assets/images/hero_chuy_library_1796286139671.jpg"
                  alt={h.title}
                  aspectClass="aspect-[16/9]"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-4 rounded-lg overflow-hidden border border-white/15 aspect-[4/3]">
                <ResilientImage
                  src="/src/assets/images/event_book_exhibition_1796286141782.jpg"
                  alt="Книжные выставки и фонды"
                  aspectClass="aspect-[4/3]"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-4 rounded-lg overflow-hidden border border-white/15 aspect-[4/3]">
                <ResilientImage
                  src="/src/assets/images/dept_american_corner_1796286140963.jpg"
                  alt="Молодёжь в American Corner"
                  aspectClass="aspect-[4/3]"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-4 rounded-lg overflow-hidden border border-white/15 aspect-[4/3]">
                <ResilientImage
                  src="/src/assets/images/course_coding_youth_1796286142356.jpg"
                  alt="Образовательные мероприятия"
                  aspectClass="aspect-[4/3]"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Utility Ribbon */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-slate-700">
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-600 shrink-0" />
              <span className="font-medium text-[#0B1F3A]">{h.hoursLabel}:</span>
              <span className="tabular-nums">{h.hoursValue}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
              <span className="font-medium text-[#0B1F3A]">{h.addressLabel}:</span>
              <span>{h.addressValue}</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${settings.phonePrimary || '+996559348285'}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#0B1F3A] hover:text-teal-600 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-teal-600" />
              <span>{settings.phonePrimary || '+996559348285'}</span>
            </a>
            <a
              href="https://www.instagram.com/kant_library/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{UI_TEXT.contactsPage[lang].igLibrary}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. About the Library Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A] leading-tight [text-wrap:balance]">
              {a.heading}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed font-medium">
              {a.lead}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {a.body1}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {a.body2}
            </p>

            {/* Editable Library Figures — zero invented stats */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {a.editableStatsTitle}
                </h3>
                <button
                  type="button"
                  onClick={onOpenSettingsModal}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{a.editFieldsBtn}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-3.5 rounded-md bg-white border border-slate-200">
                  <p className="text-xs text-slate-500">{a.statBooks}</p>
                  <p className="mt-1 text-sm font-semibold text-[#0B1F3A] tabular-nums">
                    {settings.bookFundTotal || a.notSpecified}
                  </p>
                </div>
                <div className="p-3.5 rounded-md bg-white border border-slate-200">
                  <p className="text-xs text-slate-500">{a.statReaders}</p>
                  <p className="mt-1 text-sm font-semibold text-[#0B1F3A] tabular-nums">
                    {settings.annualReaders || a.notSpecified}
                  </p>
                </div>
                <div className="p-3.5 rounded-md bg-white border border-slate-200">
                  <p className="text-xs text-slate-500">{a.statRooms}</p>
                  <p className="mt-1 text-sm font-semibold text-[#0B1F3A] tabular-nums">
                    {settings.readingRoomsCount || a.notSpecified}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-500">{a.editableStatsHint}</p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {a.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-6 rounded-lg bg-white border border-slate-200 flex flex-col justify-between space-y-3"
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Departments & Centers Showcase */}
      <section className="bg-slate-100/80 border-y border-slate-200 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
                {d.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600">{d.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('departments')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap"
            >
              <span>{h.btnDepartments}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept, index) => (
              <motion.article
                key={dept.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={dept.image}
                    alt={dept.title[lang]}
                    aspectClass="aspect-[4/3]"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <p className="text-xs text-teal-700 font-medium">
                      {dept.subtitle[lang]}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                      {dept.title[lang]}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {dept.description[lang]}
                    </p>
                    <p className="text-xs text-slate-500 pt-1">
                      {dept.highlights[lang].join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          dept.id === 'manas-ordo' ? 'events' : 'courses'
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-teal-700 transition-colors"
                    >
                      <span>{dept.ctaLabel[lang]}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    {dept.instagramUrl && dept.instagramLabel && (
                      <a
                        href={dept.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 transition-colors"
                      >
                        <Instagram className="w-3.5 h-3.5" />
                        <span>{dept.instagramLabel[lang]}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Quick Preview: Courses & Upcoming Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Featured Courses */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                {UI_TEXT.coursesPage[lang].heading}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="text-sm font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>{d.openAll}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {courses.slice(0, 4).map((course) => (
                <div
                  key={course.id}
                  className="p-4 rounded-lg bg-white border border-slate-200 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">
                      {course.category === 'language'
                        ? UI_TEXT.coursesPage[lang].languageHeading
                        : UI_TEXT.coursesPage[lang].techHeading}{' '}
                      · {course.ageGroup[lang]}
                    </p>
                    <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                      {course.title[lang]}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('courses')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>{UI_TEXT.coursesPage[lang].enrollBtn}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                {UI_TEXT.eventsPage[lang].heading}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="text-sm font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>{h.btnEvents}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {events.slice(0, 4).map((evt) => (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => onNavigate('events')}
                  className="w-full text-left p-4 rounded-lg bg-white border border-slate-200 hover:border-teal-500/60 transition-colors flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 tabular-nums">
                      {EVENT_CATEGORY_LABELS[evt.category][lang]} · {evt.date}
                    </p>
                    <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                      {evt.title[lang]}
                    </h3>
                  </div>
                  <Calendar className="w-4 h-4 text-teal-600 shrink-0 mt-1" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
