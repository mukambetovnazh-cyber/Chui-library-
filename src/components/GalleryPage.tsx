import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Upload, X } from 'lucide-react';
import type { GalleryCategory, GalleryItem, Language } from '../types';
import { GALLERY_CATEGORY_LABELS, UI_TEXT } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface GalleryPageProps {
  lang: Language;
  gallery: GalleryItem[];
  onAddPhoto: (item: Omit<GalleryItem, 'id'>) => Promise<void>;
}

const ALL_GALLERY_CATEGORIES: GalleryCategory[] = [
  'life',
  'readers',
  'children',
  'courses',
  'international',
  'seminars',
  'books',
];

export function GalleryPage({ lang, gallery, onAddPhoto }: GalleryPageProps) {
  const gCopy = UI_TEXT.galleryPage[lang];
  const [selectedCategory, setSelectedCategory] = useState<'all' | GalleryCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [category, setCategory] = useState<GalleryCategory>('life');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [date, setDate] = useState('2026-12-03');
  const [image, setImage] = useState('/src/assets/images/hero_chuy_library_1796286139671.jpg');
  const [saving, setSaving] = useState(false);

  const filtered =
    selectedCategory === 'all'
      ? gallery
      : gallery.filter((item) => item.category === selectedCategory);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    if (!title.trim()) return;
    setSaving(true);
    try {
      await onAddPhoto({
        category,
        title: { ky: title.trim(), ru: title.trim(), en: title.trim() },
        caption: {
          ky: caption.trim() || title.trim(),
          ru: caption.trim() || title.trim(),
          en: caption.trim() || title.trim(),
        },
        date,
        image,
      });
      setTitle('');
      setCaption('');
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
            {gCopy.heading}
          </h1>
          <p className="text-base text-slate-600">{gCopy.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{gCopy.addPhotoBtn}</span>
        </button>
      </div>

      {/* Category Filter Buttons */}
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
          {gCopy.allFilter}
        </button>
        {ALL_GALLERY_CATEGORIES.map((cat) => (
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
            {GALLERY_CATEGORY_LABELS[cat][lang]}
          </button>
        ))}
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.03 }}
            className="bg-white rounded-lg border border-slate-200 overflow-hidden group cursor-pointer"
            onClick={() => setLightboxItem(item)}
          >
            <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
              <ResilientImage
                src={item.image}
                alt={item.title[lang]}
                aspectClass="aspect-[4/3]"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="p-4 space-y-1">
              <p className="text-xs text-slate-500 tabular-nums">
                {GALLERY_CATEGORY_LABELS[item.category][lang]} · {item.date}
              </p>
              <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
                {item.title[lang]}
              </h2>
              <p className="text-xs text-slate-600 line-clamp-2">
                {item.caption[lang]}
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-slate-900 max-h-[70vh] overflow-hidden flex items-center justify-center">
              <ResilientImage
                src={lightboxItem.image}
                alt={lightboxItem.title[lang]}
                aspectClass="aspect-[16/9]"
                className="w-full max-h-[70vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute top-3 right-3 p-2 rounded-md bg-slate-900/80 text-white hover:bg-slate-900"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-1">
              <p className="text-xs text-teal-700 font-medium tabular-nums">
                {GALLERY_CATEGORY_LABELS[lightboxItem.category][lang]} · {lightboxItem.date}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                {lightboxItem.title[lang]}
              </h3>
              <p className="text-sm text-slate-600">{lightboxItem.caption[lang]}</p>
            </div>
          </div>
        </div>
      )}

      {/* Add Photo Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-lg border border-slate-200 max-w-md w-full p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                {gCopy.addPhotoBtn}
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
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Категория
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as GalleryCategory)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  >
                    {ALL_GALLERY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {GALLERY_CATEGORY_LABELS[cat][lang]}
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
                  Название фотографии *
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
                  Подпись к фото
                </label>
                <textarea
                  rows={2}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Файл фотографии
                </label>
                <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1F3A] bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>Выбрать фото с устройства</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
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
                  className="px-5 py-2 text-sm font-semibold text-white bg-teal-600 rounded-md"
                >
                  {gCopy.addPhotoBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
