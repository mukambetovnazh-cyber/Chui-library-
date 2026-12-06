import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import type { EditableLibrarySettings, Language, PageId } from '../types';
import { UI_TEXT } from '../i18n/translations';

interface FooterProps {
  lang: Language;
  settings: EditableLibrarySettings;
  onNavigate: (page: PageId) => void;
}

export function Footer({ lang, settings, onNavigate }: FooterProps) {
  const f = UI_TEXT.footer[lang];
  const nav = UI_TEXT.nav[lang];
  const brand = UI_TEXT.brand[lang];

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: nav.home },
    { id: 'about', label: nav.about },
    { id: 'departments', label: nav.departments },
    { id: 'courses', label: nav.courses },
    { id: 'events', label: nav.events },
    { id: 'catalog', label: nav.catalog },
    { id: 'gallery', label: nav.gallery },
    { id: 'contacts', label: nav.contacts },
  ];

  return (
    <footer className="bg-[#0B1F3A] text-slate-200 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800/80">
          {/* Institutional Identity */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <p className="font-display text-2xl font-semibold text-white tracking-tight">
                {brand.name}
              </p>
              <p className="text-sm text-teal-300 font-medium mt-0.5">
                {brand.english} · {brand.city}
              </p>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md flex items-start gap-2">
              <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>{f.description}</span>
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={`tel:${settings.phonePrimary || '+996559348285'}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-teal-300 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-teal-400" />
                <span>{settings.phonePrimary || '+996559348285'}</span>
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
              {f.navigation}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-slate-300 hover:text-teal-300 transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Instagram Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
              {f.social}
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/kant_library/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-md border border-slate-700/80 bg-slate-900/50 hover:border-teal-500/60 hover:text-white text-sm text-slate-200 transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-teal-400" />
                  <span>{f.igLibrary}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
              <a
                href="https://www.instagram.com/kantamericancorner/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-md border border-slate-700/80 bg-slate-900/50 hover:border-teal-500/60 hover:text-white text-sm text-slate-200 transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-teal-400" />
                  <span>{f.igAC}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>{f.rights}</p>
          <p className="tabular-nums">@kant_library · @kantamericancorner</p>
        </div>
      </div>
    </footer>
  );
}
