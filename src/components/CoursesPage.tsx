import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Plus, X } from 'lucide-react';
import type { CourseCategory, CourseItem, Language } from '../types';
import { UI_TEXT } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface CoursesPageProps {
  lang: Language;
  courses: CourseItem[];
  onAddCourse: (course: Omit<CourseItem, 'id'>) => Promise<void>;
  onEnroll: (payload: {
    courseId: string;
    courseTitle: string;
    fullName: string;
    age: string;
    phone: string;
    preferredLanguage: Language;
    notes: string;
  }) => Promise<void>;
}

export function CoursesPage({
  lang,
  courses,
  onAddCourse,
  onEnroll,
}: CoursesPageProps) {
  const c = UI_TEXT.coursesPage[lang];
  const [filter, setFilter] = useState<'all' | CourseCategory>('all');
  const [enrollingCourse, setEnrollingCourse] = useState<CourseItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Enrollment form state
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submittingEnroll, setSubmittingEnroll] = useState(false);
  const [enrollSuccess, setEnrollSuccess] = useState(false);

  // Add course form state
  const [newCategory, setNewCategory] = useState<CourseCategory>('language');
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newAgeGroup, setNewAgeGroup] = useState('');
  const [newSchedule, setNewSchedule] = useState('');
  const [newImage, setNewImage] = useState(
    '/src/assets/images/dept_american_corner_1796286140963.jpg'
  );
  const [savingCourse, setSavingCourse] = useState(false);

  const languageCourses = courses.filter((item) => item.category === 'language');
  const techCourses = courses.filter((item) => item.category === 'technology');

  const handleEnrollSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollingCourse || !fullName.trim() || !phone.trim()) return;
    setSubmittingEnroll(true);
    try {
      await onEnroll({
        courseId: enrollingCourse.id,
        courseTitle: enrollingCourse.title[lang],
        fullName: fullName.trim(),
        age: age.trim(),
        phone: phone.trim(),
        preferredLanguage: lang,
        notes: notes.trim(),
      });
      setEnrollSuccess(true);
      setFullName('');
      setAge('');
      setPhone('');
      setNotes('');
    } finally {
      setSubmittingEnroll(false);
    }
  };

  const handleAddCourseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDescription.trim()) return;
    setSavingCourse(true);
    try {
      await onAddCourse({
        category: newCategory,
        title: { ky: newTitle.trim(), ru: newTitle.trim(), en: newTitle.trim() },
        description: {
          ky: newDescription.trim(),
          ru: newDescription.trim(),
          en: newDescription.trim(),
        },
        ageGroup: {
          ky: newAgeGroup.trim() || '7+',
          ru: newAgeGroup.trim() || '7+',
          en: newAgeGroup.trim() || '7+',
        },
        schedule: {
          ky: newSchedule.trim() || 'График такталат',
          ru: newSchedule.trim() || 'По расписанию',
          en: newSchedule.trim() || 'By schedule',
        },
        image: newImage.trim(),
      });
      setNewTitle('');
      setNewDescription('');
      setNewAgeGroup('');
      setNewSchedule('');
      setShowAddModal(false);
    } finally {
      setSavingCourse(false);
    }
  };

  const renderCourseGrid = (list: CourseItem[]) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {list.map((course, idx) => (
        <motion.article
          key={course.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: idx * 0.03 }}
          className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col"
        >
          <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
            <ResilientImage
              src={course.image}
              alt={course.title[lang]}
              aspectClass="aspect-[4/3]"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs text-slate-500 tabular-nums">
                {c.ageLabel}: <span className="text-[#0B1F3A] font-medium">{course.ageGroup[lang]}</span>
                {' · '}
                {course.schedule[lang]}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                {course.title[lang]}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {course.description[lang]}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setEnrollSuccess(false);
                setEnrollingCourse(course);
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-md transition-colors"
            >
              {c.enrollBtn}
            </button>
          </div>
        </motion.article>
      ))}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
            {c.heading}
          </h1>
          <p className="text-base text-slate-600">{c.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap ${
                filter === 'all'
                  ? 'bg-white text-[#0B1F3A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {c.tabAll}
            </button>
            <button
              type="button"
              onClick={() => setFilter('language')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap ${
                filter === 'language'
                  ? 'bg-white text-[#0B1F3A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {c.tabLanguage}
            </button>
            <button
              type="button"
              onClick={() => setFilter('technology')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap ${
                filter === 'technology'
                  ? 'bg-white text-[#0B1F3A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {c.tabTech}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:border-[#0B1F3A] rounded-md transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>{c.addCourseBtn}</span>
          </button>
        </div>
      </div>

      {/* Sections */}
      {(filter === 'all' || filter === 'language') && (
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
            {c.languageHeading}
          </h2>
          {renderCourseGrid(languageCourses)}
        </section>
      )}

      {(filter === 'all' || filter === 'technology') && (
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
            {c.techHeading}
          </h2>
          {renderCourseGrid(techCourses)}
        </section>
      )}

      {/* Enrollment Modal */}
      {enrollingCourse && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-lg border border-slate-200 max-w-md w-full p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-teal-700">
                  {c.enrollModalTitle}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#0B1F3A] mt-0.5">
                  {enrollingCourse.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEnrollingCourse(null)}
                className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
                aria-label={c.cancel}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {enrollSuccess ? (
              <div className="py-6 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-teal-600 mx-auto" />
                <p className="text-sm text-slate-700 leading-relaxed">
                  {c.enrollSuccess}
                </p>
                <button
                  type="button"
                  onClick={() => setEnrollingCourse(null)}
                  className="px-5 py-2 text-sm font-semibold text-white bg-[#0B1F3A] rounded-md"
                >
                  OK
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {c.fullName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-teal-600"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {c.age}
                    </label>
                    <input
                      type="text"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder={enrollingCourse.ageGroup[lang]}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {c.phone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+996..."
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-teal-600"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {c.notes}
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-teal-600"
                  />
                </div>
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEnrollingCourse(null)}
                    className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
                  >
                    {c.cancel}
                  </button>
                  <button
                    type="submit"
                    disabled={submittingEnroll}
                    className="px-5 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-md disabled:opacity-60"
                  >
                    {c.submitEnroll}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Add Course Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-lg border border-slate-200 max-w-md w-full p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                {c.addCourseBtn}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddCourseSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Направление
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as CourseCategory)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                >
                  <option value="language">{c.languageHeading}</option>
                  <option value="technology">{c.techHeading}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Название курса *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Краткое описание *
                </label>
                <textarea
                  rows={3}
                  required
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {c.ageLabel}
                  </label>
                  <input
                    type="text"
                    value={newAgeGroup}
                    onChange={(e) => setNewAgeGroup(e.target.value)}
                    placeholder="12–16 лет"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {c.scheduleLabel}
                  </label>
                  <input
                    type="text"
                    value={newSchedule}
                    onChange={(e) => setNewSchedule(e.target.value)}
                    placeholder="Вт / Чт"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Фотография (URL или выбор изображения)
                </label>
                <select
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                >
                  <option value="/src/assets/images/dept_american_corner_1796286140963.jpg">
                    American Corner
                  </option>
                  <option value="/src/assets/images/course_coding_youth_1796286142356.jpg">
                    IT / Coding Workshop
                  </option>
                  <option value="/src/assets/images/dept_children_hall_1796286139924.jpg">
                    Детский отдел
                  </option>
                  <option value="/src/assets/images/dept_manas_ordo_1796286141290.jpg">
                    «Манас ордо»
                  </option>
                  <option value="/src/assets/images/hero_chuy_library_1796286139671.jpg">
                    Читальный зал
                  </option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-sm text-slate-600"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  disabled={savingCourse}
                  className="px-5 py-2 text-sm font-semibold text-white bg-[#0B1F3A] rounded-md"
                >
                  {c.addCourseBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
