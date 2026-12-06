import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Plus, Upload, X } from 'lucide-react';
import type { EventCategory, EventItem, Language } from '../types';
import { EVENT_CATEGORY_LABELS, UI_TEXT } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface EventsPageProps {
  lang: Language;
  events: EventItem[];
  onAddEvent: (event: Omit<EventItem, 'id'>) => Promise<void>;
}

const ALL_EVENT_CATEGORIES: EventCategory[] = [
  'education',
  'international',
  'youth',
  'technovation',
  'it',
  'workshop',
  'seminar',
  'exhibition',
  'literary',
  'cultural',
  'meeting',
];

export function EventsPage({ lang, events, onAddEvent }: EventsPageProps) {
  const eCopy = UI_TEXT.eventsPage[lang];
  const [selectedCategory, setSelectedCategory] = useState<'all' | EventCategory>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const [category, setCategory] = useState<EventCategory>('education');
  const [date, setDate] = useState('2026-12-28');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Главный читальный зал');
  const [image, setImage] = useState('/src/assets/images/event_book_exhibition_1796286141782.jpg');
  const [saving, setSaving] = useState(false);

  const filtered =
    selectedCategory === 'all'
      ? events
      : events.filter((item) => item.category === selectedCategory);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    setSaving(true);
    try {
      await onAddEvent({
        category,
        date,
        title: { ky: title.trim(), ru: title.trim(), en: title.trim() },
        description: {
          ky: description.trim(),
          ru: description.trim(),
          en: description.trim(),
        },
        location: {
          ky: location.trim(),
          ru: location.trim(),
          en: location.trim(),
        },
        image,
      });
      setTitle('');
      setDescription('');
      setShowAddModal(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="space-y-2 max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
            {eCopy.heading}
          </h1>
          <p className="text-base text-slate-600">{eCopy.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{eCopy.addEventBtn}</span>
        </button>
      </div>

      {/* Interactive Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
            selectedCategory === 'all'
              ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
          }`}
        >
          {eCopy.allFilter}
        </button>
        {ALL_EVENT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
            }`}
          >
            {EVENT_CATEGORY_LABELS[cat][lang]}
          </button>
        ))}
      </div>

      {/* Events List */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-lg border border-slate-200 text-slate-500 text-sm">
          {eCopy.empty}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((evt, idx) => (
            <motion.article
              key={evt.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.03 }}
              className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <ResilientImage
                  src={evt.image}
                  alt={evt.title[lang]}
                  aspectClass="aspect-[4/3]"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-medium text-teal-700">
                      {EVENT_CATEGORY_LABELS[evt.category][lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {evt.date}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">
                    {evt.title[lang]}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {evt.description[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>
                    {eCopy.locationLabel}: {evt.location[lang]}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Add Event / News Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-lg border border-slate-200 max-w-lg w-full p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                {eCopy.addEventBtn}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Категория
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as EventCategory)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  >
                    {ALL_EVENT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {EVENT_CATEGORY_LABELS[cat][lang]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Дата
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Заголовок новости или мероприятия *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Описание *
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {eCopy.locationLabel}
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Фотография
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#0B1F3A] bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Загрузить с устройства</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                  </label>
                  <select
                    value={image.startsWith('data:') ? '' : image}
                    onChange={(e) => {
                      if (e.target.value) setImage(e.target.value);
                    }}
                    className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-md"
                  >
                    <option value="/src/assets/images/event_book_exhibition_1796286141782.jpg">
                      Книжная выставка
                    </option>
                    <option value="/src/assets/images/course_coding_youth_1796286142356.jpg">
                      Technovation / IT
                    </option>
                    <option value="/src/assets/images/dept_american_corner_1796286140963.jpg">
                      American Corner
                    </option>
                    <option value="/src/assets/images/dept_children_hall_1796286139924.jpg">
                      Детский отдел
                    </option>
                    <option value="/src/assets/images/dept_manas_ordo_1796286141290.jpg">
                      «Манас ордо»
                    </option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-sm text-slate-600"
                >
                  {UI_TEXT.coursesPage[lang].cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-md"
                >
                  {eCopy.addEventBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
