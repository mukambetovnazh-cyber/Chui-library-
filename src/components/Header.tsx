import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language, PageId } from '../types';
import { LANGUAGES, UI_TEXT } from '../i18n/translations';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({ lang, onChangeLang, activePage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navCopy = UI_TEXT.nav[lang];
  const brandCopy = UI_TEXT.brand[lang];

  const primaryLinks: { id: PageId; label: string }[] = [
    { id: 'about', label: navCopy.about },
    { id: 'departments', label: navCopy.departments },
    { id: 'courses', label: navCopy.courses },
    { id: 'events', label: navCopy.events },
    { id: 'catalog', label: navCopy.catalog },
  ];

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 rounded-sm"
          aria-label={brandCopy.name}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="6" fill="#0B1F3A" />
            <path
              d="M8 9.5C8 8.67157 8.67157 8 9.5 8H15V23.5H9.5C8.67157 23.5 8 22.8284 8 22V9.5Z"
              stroke="#F8FAFC"
              strokeWidth="1.6"
            />
            <path
              d="M17 8H22.5C23.3284 8 24 8.67157 24 9.5V22C24 22.8284 23.3284 23.5 22.5 23.5H17V8Z"
              stroke="#2DD4BF"
              strokeWidth="1.6"
            />
          </svg>
          <span className="font-display font-semibold text-base sm:text-lg tracking-tight text-[#0B1F3A] whitespace-nowrap">
            Chuy Library
          </span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {primaryLinks.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 ${
                  isActive
                    ? 'text-[#0B1F3A] font-semibold'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-teal-600"
                  />
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleSelect('gallery')}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 ${
              activePage === 'gallery'
                ? 'text-[#0B1F3A] font-semibold'
                : 'text-slate-600 hover:text-[#0B1F3A]'
            }`}
          >
            {navCopy.gallery}
            {activePage === 'gallery' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-teal-600"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center bg-slate-100 p-0.5 rounded-md border border-slate-200"
          >
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => onChangeLang(l.code)}
                title={l.native}
                className={`px-2 py-1 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  lang === l.code
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleSelect('contacts')}
            className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            {navCopy.contacts}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0B1F3A] hover:bg-slate-100 transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {[
              { id: 'home' as PageId, label: navCopy.home },
              ...primaryLinks,
              { id: 'gallery' as PageId, label: navCopy.gallery },
              { id: 'contacts' as PageId, label: navCopy.contacts },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                  activePage === item.id
                    ? 'bg-slate-100 text-[#0B1F3A] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
