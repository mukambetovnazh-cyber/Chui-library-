import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type {
  BookItem,
  CourseItem,
  EditableLibrarySettings,
  EventItem,
  GalleryItem,
  Language,
  LibraryDatabase,
  PageId,
} from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { DepartmentsPage } from './components/DepartmentsPage';
import { CoursesPage } from './components/CoursesPage';
import { EventsPage } from './components/EventsPage';
import { CatalogPage } from './components/CatalogPage';
import { GalleryPage } from './components/GalleryPage';
import { ContactsPage } from './components/ContactsPage';
import { SettingsModal } from './components/SettingsModal';

const EMPTY_SETTINGS: EditableLibrarySettings = {
  phonePrimary: '+996559348285',
  phoneSecondary: '',
  email: '',
  bookFundTotal: '',
  annualReaders: '',
  readingRoomsCount: '',
  ecatalogUrl: '',
  directorNote: { ky: '', ru: '', en: '' },
};

export default function App() {
  const [lang, setLang] = useState<Language>('ru');
  const [activePage, setActivePage] = useState<PageId>('home');
  const [data, setData] = useState<LibraryDatabase>({
    courses: [],
    events: [],
    books: [],
    gallery: [],
    settings: EMPTY_SETTINGS,
    enrollments: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const loadLibrary = async () => {
    try {
      setError(null);
      const res = await fetch('/api/library');
      if (!res.ok) throw new Error('Failed to load library data');
      const json = (await res.json()) as LibraryDatabase;
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load content');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLibrary();
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddCourse = async (course: Omit<CourseItem, 'id'>) => {
    const res = await fetch('/api/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(course),
    });
    if (!res.ok) throw new Error('Failed to add course');
    const created = (await res.json()) as CourseItem;
    setData((prev) => ({ ...prev, courses: [created, ...prev.courses] }));
  };

  const handleAddEvent = async (event: Omit<EventItem, 'id'>) => {
    const res = await fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event),
    });
    if (!res.ok) throw new Error('Failed to add event');
    const created = (await res.json()) as EventItem;
    setData((prev) => ({ ...prev, events: [created, ...prev.events] }));
  };

  const handleAddPhoto = async (photo: Omit<GalleryItem, 'id'>) => {
    const res = await fetch('/api/gallery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(photo),
    });
    if (!res.ok) throw new Error('Failed to add gallery photo');
    const created = (await res.json()) as GalleryItem;
    setData((prev) => ({ ...prev, gallery: [created, ...prev.gallery] }));
  };

  const handleAddBook = async (book: Omit<BookItem, 'id'>) => {
    const res = await fetch('/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    });
    if (!res.ok) throw new Error('Failed to add book');
    const created = (await res.json()) as BookItem;
    setData((prev) => ({ ...prev, books: [created, ...prev.books] }));
  };

  const handleEnroll = async (payload: {
    courseId: string;
    courseTitle: string;
    fullName: string;
    age: string;
    phone: string;
    preferredLanguage: Language;
    notes: string;
  }) => {
    const res = await fetch('/api/enrollments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to enroll');
  };

  const handleSaveSettings = async (updates: Partial<EditableLibrarySettings>) => {
    const res = await fetch('/api/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error('Failed to update settings');
    const updated = (await res.json()) as EditableLibrarySettings;
    setData((prev) => ({ ...prev, settings: updated }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header
        lang={lang}
        onChangeLang={setLang}
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {error && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <div className="p-4 rounded-md bg-rose-50 border border-rose-200 text-sm text-rose-800 flex items-center justify-between">
              <span>{error}</span>
              <button
                type="button"
                onClick={loadLibrary}
                className="text-xs font-semibold underline"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="animate-pulse space-y-6">
              <div className="h-64 rounded-lg bg-slate-200" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="h-44 rounded-lg bg-slate-200" />
                <div className="h-44 rounded-lg bg-slate-200" />
                <div className="h-44 rounded-lg bg-slate-200" />
              </div>
            </div>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activePage}-${lang}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {activePage === 'home' && (
                <HomePage
                  lang={lang}
                  courses={data.courses}
                  events={data.events}
                  settings={data.settings}
                  onNavigate={handleNavigate}
                  onOpenSettingsModal={() => setShowSettingsModal(true)}
                />
              )}
              {activePage === 'about' && (
                <AboutPage
                  lang={lang}
                  settings={data.settings}
                  onNavigate={handleNavigate}
                  onOpenSettingsModal={() => setShowSettingsModal(true)}
                />
              )}
              {activePage === 'departments' && (
                <DepartmentsPage lang={lang} onNavigate={handleNavigate} />
              )}
              {activePage === 'courses' && (
                <CoursesPage
                  lang={lang}
                  courses={data.courses}
                  onAddCourse={handleAddCourse}
                  onEnroll={handleEnroll}
                />
              )}
              {activePage === 'events' && (
                <EventsPage
                  lang={lang}
                  events={data.events}
                  onAddEvent={handleAddEvent}
                />
              )}
              {activePage === 'catalog' && (
                <CatalogPage
                  lang={lang}
                  books={data.books}
                  settings={data.settings}
                  onAddBook={handleAddBook}
                  onOpenSettingsModal={() => setShowSettingsModal(true)}
                />
              )}
              {activePage === 'gallery' && (
                <GalleryPage
                  lang={lang}
                  gallery={data.gallery}
                  onAddPhoto={handleAddPhoto}
                />
              )}
              {activePage === 'contacts' && (
                <ContactsPage
                  lang={lang}
                  settings={data.settings}
                  onOpenSettingsModal={() => setShowSettingsModal(true)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      <Footer lang={lang} settings={data.settings} onNavigate={handleNavigate} />

      {showSettingsModal && (
        <SettingsModal
          lang={lang}
          settings={data.settings}
          onClose={() => setShowSettingsModal(false)}
          onSave={handleSaveSettings}
        />
      )}
    </div>
  );
}
