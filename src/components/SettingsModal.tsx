import { useState } from 'react';
import { X } from 'lucide-react';
import type { EditableLibrarySettings, Language } from '../types';
import { UI_TEXT } from '../i18n/translations';

interface SettingsModalProps {
  lang: Language;
  settings: EditableLibrarySettings;
  onClose: () => void;
  onSave: (updates: Partial<EditableLibrarySettings>) => Promise<void>;
}

export function SettingsModal({
  lang,
  settings,
  onClose,
  onSave,
}: SettingsModalProps) {
  const [phonePrimary, setPhonePrimary] = useState(settings.phonePrimary);
  const [phoneSecondary, setPhoneSecondary] = useState(settings.phoneSecondary);
  const [email, setEmail] = useState(settings.email);
  const [bookFundTotal, setBookFundTotal] = useState(settings.bookFundTotal);
  const [annualReaders, setAnnualReaders] = useState(settings.annualReaders);
  const [readingRoomsCount, setReadingRoomsCount] = useState(settings.readingRoomsCount);
  const [ecatalogUrl, setEcatalogUrl] = useState(settings.ecatalogUrl);
  const [saving, setSaving] = useState(false);

  const a = UI_TEXT.about[lang];
  const c = UI_TEXT.contactsPage[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        phonePrimary: phonePrimary.trim(),
        phoneSecondary: phoneSecondary.trim(),
        email: email.trim(),
        bookFundTotal: bookFundTotal.trim(),
        annualReaders: annualReaders.trim(),
        readingRoomsCount: readingRoomsCount.trim(),
        ecatalogUrl: ecatalogUrl.trim(),
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-lg border border-slate-200 max-w-lg w-full p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
            {a.editFieldsBtn}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {c.phoneLabel}
              </label>
              <input
                type="tel"
                value={phonePrimary}
                onChange={(e) => setPhonePrimary(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {c.extraPhoneLabel}
              </label>
              <input
                type="tel"
                value={phoneSecondary}
                onChange={(e) => setPhoneSecondary(e.target.value)}
                placeholder="+996..."
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {c.emailLabel}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="library@..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {a.statBooks}
              </label>
              <input
                type="text"
                value={bookFundTotal}
                onChange={(e) => setBookFundTotal(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {a.statReaders}
              </label>
              <input
                type="text"
                value={annualReaders}
                onChange={(e) => setAnnualReaders(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {a.statRooms}
              </label>
              <input
                type="text"
                value={readingRoomsCount}
                onChange={(e) => setReadingRoomsCount(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {UI_TEXT.catalogPage[lang].ecatalogTitle} (URL)
            </label>
            <input
              type="url"
              value={ecatalogUrl}
              onChange={(e) => setEcatalogUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-600"
            >
              {UI_TEXT.coursesPage[lang].cancel}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-md"
            >
              OK
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
