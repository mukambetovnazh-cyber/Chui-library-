import { useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Edit3,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Plus,
  RotateCcw,
} from 'lucide-react';
import type { EditableLibrarySettings, Language } from '../types';
import { UI_TEXT } from '../i18n/translations';

interface ContactsPageProps {
  lang: Language;
  settings: EditableLibrarySettings;
  onOpenSettingsModal: () => void;
}

export function ContactsPage({
  lang,
  settings,
  onOpenSettingsModal,
}: ContactsPageProps) {
  const c = UI_TEXT.contactsPage[lang];
  const notSet = UI_TEXT.about[lang].notSpecified;
  const [zoom, setZoom] = useState(1);

  const primaryPhone = settings.phonePrimary || '+996559348285';
  const cleanDigits = primaryPhone.replace(/[^0-9]/g, '');
  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=%D0%9A%D1%8B%D1%80%D0%B3%D1%8B%D0%B7%D1%81%D1%82%D0%B0%D0%BD+%D0%9A%D0%B0%D0%BD%D1%82+%D1%83%D0%BB%D0%B8%D1%86%D0%B0+%D0%9C%D0%B0%D0%BB%D0%B8%D0%BA%D0%BE%D0%B2%D0%B0+5';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-8">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
            {c.heading}
          </h1>
          <p className="text-base text-slate-600">{c.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onOpenSettingsModal}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:border-[#0B1F3A] rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>{c.editBtn}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Official Contact Details */}
        <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200 p-6 sm:p-8 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              {c.orgName}
            </h2>

            <dl className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {c.addressLabel}
                  </dt>
                  <dd className="text-slate-800 font-medium mt-0.5 leading-relaxed">
                    {c.addressValue}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {c.phoneLabel}
                  </dt>
                  <dd className="mt-0.5 space-y-1">
                    <a
                      href={`tel:${primaryPhone}`}
                      className="block text-base font-semibold text-[#0B1F3A] hover:text-teal-700 transition-colors tabular-nums"
                    >
                      {primaryPhone}
                    </a>
                    {settings.phoneSecondary ? (
                      <a
                        href={`tel:${settings.phoneSecondary}`}
                        className="block text-sm text-slate-600 hover:text-teal-700 tabular-nums"
                      >
                        {settings.phoneSecondary}
                      </a>
                    ) : (
                      <p className="text-xs text-slate-400">
                        {c.extraPhoneLabel}: {notSet}
                      </p>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {c.emailLabel}
                  </dt>
                  <dd className="mt-0.5">
                    {settings.email ? (
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-sm font-medium text-[#0B1F3A] hover:text-teal-700"
                      >
                        {settings.email}
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400">{notSet}</span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {c.hoursLabel}
                  </dt>
                  <dd className="text-slate-700 mt-0.5 space-y-0.5 tabular-nums">
                    <p>{c.hoursMonFri}</p>
                    <p className="text-slate-500">{c.hoursSatSun}</p>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Direct Actions: Call + WhatsApp + Instagram */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`tel:${primaryPhone}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#13315C] rounded-md transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{c.callBtn}</span>
              </a>
              <a
                href={`https://wa.me/${cleanDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{c.whatsappBtn}</span>
              </a>
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {c.instagramTitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href="https://www.instagram.com/kant_library/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-md border border-slate-200 hover:border-teal-500 text-xs font-semibold text-[#0B1F3A] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Instagram className="w-4 h-4 text-teal-600" />
                    <span>{c.igLibrary}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
                <a
                  href="https://www.instagram.com/kantamericancorner/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-md border border-slate-200 hover:border-teal-500 text-xs font-semibold text-[#0B1F3A] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Instagram className="w-4 h-4 text-teal-600" />
                    <span>{c.igAC}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Location Map Card */}
        <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
                {c.mapTitle}
              </h2>
              <p className="text-xs text-slate-500">{c.mapDirections}</p>
            </div>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-md transition-colors whitespace-nowrap"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>{c.openGoogleMaps}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Interactive Architectural Street Map of Kant (Malikova St., 5) */}
          <div className="relative flex-1 min-h-[380px] bg-[#EEF2F6] overflow-hidden select-none">
            <div
              className="w-full h-full transition-transform duration-200 ease-out origin-center"
              style={{ transform: `scale(${zoom})` }}
            >
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full min-h-[380px]"
                role="img"
                aria-label={c.addressValue}
              >
                {/* City Blocks */}
                <rect width="800" height="500" fill="#EEF2F6" />
                <rect x="60" y="55" width="180" height="120" rx="6" fill="#E2E8F0" />
                <rect x="285" y="55" width="215" height="120" rx="6" fill="#E2E8F0" />
                <rect x="545" y="55" width="195" height="120" rx="6" fill="#E2E8F0" />

                <rect x="60" y="220" width="180" height="135" rx="6" fill="#D1FAE5" fillOpacity="0.45" />
                <rect x="285" y="220" width="215" height="135" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                <rect x="545" y="220" width="195" height="135" rx="6" fill="#E2E8F0" />

                <rect x="60" y="395" width="180" height="75" rx="6" fill="#E2E8F0" />
                <rect x="285" y="395" width="215" height="75" rx="6" fill="#E2E8F0" />
                <rect x="545" y="395" width="195" height="75" rx="6" fill="#E2E8F0" />

                {/* Main Streets */}
                <line x1="0" y1="198" x2="800" y2="198" stroke="#FFFFFF" strokeWidth="22" />
                <line x1="0" y1="198" x2="800" y2="198" stroke="#CBD5E1" strokeWidth="1" />
                <line x1="0" y1="375" x2="800" y2="375" stroke="#FFFFFF" strokeWidth="16" />
                <line x1="262" y1="0" x2="262" y2="500" stroke="#FFFFFF" strokeWidth="18" />
                <line x1="522" y1="0" x2="522" y2="500" stroke="#FFFFFF" strokeWidth="16" />

                {/* Street Labels */}
                <text x="95" y="203" fill="#475569" fontSize="12" fontWeight="600" fontFamily="Manrope, sans-serif">
                  ул. Маликова / Malikova St.
                </text>
                <text x="560" y="203" fill="#64748B" fontSize="11" fontFamily="Manrope, sans-serif">
                  г. Кант · Чуйская область
                </text>

                {/* Library Building Highlight */}
                <rect x="335" y="242" width="115" height="58" rx="6" fill="#0B1F3A" />
                <text x="392" y="275" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">
                  Chuy Library
                </text>

                {/* Location Pin */}
                <g transform="translate(392, 228)">
                  <circle r="18" fill="#0D9488" fillOpacity="0.2" />
                  <circle r="8" fill="#0D9488" stroke="#FFFFFF" strokeWidth="2.5" />
                </g>
              </svg>
            </div>

            {/* Map Controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-1 bg-white border border-slate-200 rounded-md p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                className="w-8 h-8 flex items-center justify-center rounded-sm hover:bg-slate-100 text-[#0B1F3A]"
                aria-label="Zoom in"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                className="w-8 h-8 flex items-center justify-center rounded-sm hover:bg-slate-100 text-[#0B1F3A]"
                aria-label="Zoom out"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="w-8 h-8 flex items-center justify-center rounded-sm hover:bg-slate-100 text-[#0B1F3A]"
                aria-label="Reset map"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-md px-3.5 py-2.5 max-w-xs shadow-sm">
              <p className="text-xs font-semibold text-[#0B1F3A]">{c.orgName}</p>
              <p className="text-xs text-slate-600 mt-0.5">{c.addressValue}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
