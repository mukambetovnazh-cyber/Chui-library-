import { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, ExternalLink, Plus, Search, X } from 'lucide-react';
import type {
  BookCategory,
  BookItem,
  BookLanguage,
  EditableLibrarySettings,
  Language,
} from '../types';
import {
  BOOK_CATEGORY_LABELS,
  BOOK_LANGUAGE_LABELS,
  UI_TEXT,
} from '../i18n/translations';

interface CatalogPageProps {
  lang: Language;
  books: BookItem[];
  settings: EditableLibrarySettings;
  onAddBook: (book: Omit<BookItem, 'id'>) => Promise<void>;
  onOpenSettingsModal: () => void;
}

export function CatalogPage({
  lang,
  books,
  settings,
  onAddBook,
  onOpenSettingsModal,
}: CatalogPageProps) {
  const c = UI_TEXT.catalogPage[lang];
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | BookCategory>('all');
  const [languageFilter, setLanguageFilter] = useState<'all' | BookLanguage>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // Add book state
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [bookLang, setBookLang] = useState<BookLanguage>('ky');
  const [bookCat, setBookCat] = useState<BookCategory>('fiction');
  const [year, setYear] = useState('2024');
  const [shelfCode, setShelfCode] = useState('');
  const [saving, setSaving] = useState(false);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
      if (categoryFilter !== 'all' && b.category !== categoryFilter) return false;
      if (languageFilter !== 'all' && b.language !== languageFilter) return false;
      if (q) {
        return (
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [books, query, categoryFilter, languageFilter]);

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;
    setSaving(true);
    try {
      await onAddBook({
        title: title.trim(),
        author: author.trim(),
        language: bookLang,
        category: bookCat,
        year: year.trim() || '2026',
        shelfCode: shelfCode.trim() || 'ОБЩ-01',
        available: true,
      });
      setTitle('');
      setAuthor('');
      setShelfCode('');
      setShowAddModal(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="space-y-2 max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
            {c.heading}
          </h1>
          <p className="text-base text-slate-600">{c.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{c.addBookBtn}</span>
        </button>
      </div>

      {/* Collection Summary Blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(['fiction', 'children', 'educational', 'science'] as BookCategory[]).map(
          (cat) => {
            const isActive = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(isActive ? 'all' : cat)}
                className={`text-left p-5 rounded-lg border transition-colors ${
                  isActive
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-[#0B1F3A] border-slate-200 hover:border-teal-500'
                }`}
              >
                <BookOpen
                  className={`w-5 h-5 mb-3 ${
                    isActive ? 'text-teal-300' : 'text-teal-600'
                  }`}
                />
                <h2 className="font-display text-lg font-semibold">
                  {BOOK_CATEGORY_LABELS[cat][lang]}
                </h2>
              </button>
            );
          }
        )}
      </div>

      {/* Search & Language Filters */}
      <div className="bg-white p-4 rounded-lg border border-slate-200 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={c.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-teal-600"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value as 'all' | BookCategory)
          }
          className="px-3.5 py-2.5 text-sm border border-slate-200 rounded-md bg-white"
        >
          <option value="all">{c.allCategories}</option>
          {(['fiction', 'children', 'educational', 'science'] as BookCategory[]).map(
            (cat) => (
              <option key={cat} value={cat}>
                {BOOK_CATEGORY_LABELS[cat][lang]}
              </option>
            )
          )}
        </select>
        <select
          value={languageFilter}
          onChange={(e) =>
            setLanguageFilter(e.target.value as 'all' | BookLanguage)
          }
          className="px-3.5 py-2.5 text-sm border border-slate-200 rounded-md bg-white"
        >
          <option value="all">{c.allLanguages}</option>
          {(['ky', 'ru', 'en', 'tr', 'other'] as BookLanguage[]).map((bl) => (
            <option key={bl} value={bl}>
              {BOOK_LANGUAGE_LABELS[bl][lang]}
            </option>
          ))}
        </select>
      </div>

      {/* Catalog Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        {filteredBooks.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            {c.empty}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                  <th className="py-3.5 px-4">{c.colTitle}</th>
                  <th className="py-3.5 px-4">{c.colAuthor}</th>
                  <th className="py-3.5 px-4">{c.colLang}</th>
                  <th className="py-3.5 px-4">{c.colCategory}</th>
                  <th className="py-3.5 px-4">{c.colShelf}</th>
                  <th className="py-3.5 px-4">{c.colStatus}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredBooks.map((book) => (
                  <tr key={book.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-medium text-[#0B1F3A]">
                      {book.title}
                      <span className="ml-2 text-xs text-slate-400 font-mono tabular-nums">
                        ({book.year})
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{book.author}</td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {BOOK_LANGUAGE_LABELS[book.language][lang]}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {BOOK_CATEGORY_LABELS[book.category][lang]}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-500 tabular-nums">
                      {book.shelfCode}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-semibold text-teal-700">
                      {book.available ? c.available : c.checkedOut}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Future Electronic Catalog Integration Card */}
      <div className="p-6 rounded-lg bg-slate-100 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
            {c.ecatalogTitle}
          </h2>
          <p className="text-sm text-slate-600">{c.ecatalogDesc}</p>
          {!settings.ecatalogUrl && (
            <p className="text-xs text-slate-500">{c.ecatalogMissing}</p>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {settings.ecatalogUrl ? (
            <a
              href={settings.ecatalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#13315C] rounded-md"
            >
              <span>{c.ecatalogOpen}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenSettingsModal}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:border-[#0B1F3A] rounded-md"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{UI_TEXT.about[lang].editFieldsBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Add Book Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-lg border border-slate-200 max-w-md w-full p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                {c.addBookBtn}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddBook} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {c.colTitle} *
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
                  {c.colAuthor} *
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {c.colLang}
                  </label>
                  <select
                    value={bookLang}
                    onChange={(e) => setBookLang(e.target.value as BookLanguage)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  >
                    {(['ky', 'ru', 'en', 'tr', 'other'] as BookLanguage[]).map((bl) => (
                      <option key={bl} value={bl}>
                        {BOOK_LANGUAGE_LABELS[bl][lang]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {c.colCategory}
                  </label>
                  <select
                    value={bookCat}
                    onChange={(e) => setBookCat(e.target.value as BookCategory)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  >
                    {(['fiction', 'children', 'educational', 'science'] as BookCategory[]).map(
                      (cat) => (
                        <option key={cat} value={cat}>
                          {BOOK_CATEGORY_LABELS[cat][lang]}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Год издания
                  </label>
                  <input
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {c.colShelf}
                  </label>
                  <input
                    type="text"
                    value={shelfCode}
                    onChange={(e) => setShelfCode(e.target.value)}
                    placeholder="КГ-84-А12"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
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
                  className="px-5 py-2 text-sm font-semibold text-white bg-teal-600 rounded-md"
                >
                  {c.addBookBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
