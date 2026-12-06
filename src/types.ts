export type Language = 'ky' | 'ru' | 'en';

export type LocalizedText = {
  ky: string;
  ru: string;
  en: string;
};

export type PageId =
  | 'home'
  | 'about'
  | 'departments'
  | 'courses'
  | 'events'
  | 'catalog'
  | 'gallery'
  | 'contacts';

export type CourseCategory = 'language' | 'technology';

export interface CourseItem {
  id: string;
  category: CourseCategory;
  title: LocalizedText;
  description: LocalizedText;
  ageGroup: LocalizedText;
  schedule: LocalizedText;
  image: string;
}

export type EventCategory =
  | 'education'
  | 'international'
  | 'youth'
  | 'technovation'
  | 'it'
  | 'workshop'
  | 'seminar'
  | 'exhibition'
  | 'literary'
  | 'cultural'
  | 'meeting';

export interface EventItem {
  id: string;
  category: EventCategory;
  date: string;
  title: LocalizedText;
  description: LocalizedText;
  location: LocalizedText;
  image: string;
}

export type BookCategory = 'fiction' | 'children' | 'educational' | 'science';
export type BookLanguage = 'ky' | 'ru' | 'en' | 'tr' | 'other';

export interface BookItem {
  id: string;
  title: string;
  author: string;
  language: BookLanguage;
  category: BookCategory;
  year: string;
  shelfCode: string;
  available: boolean;
}

export type GalleryCategory =
  | 'life'
  | 'readers'
  | 'children'
  | 'courses'
  | 'international'
  | 'seminars'
  | 'books';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title: LocalizedText;
  caption: LocalizedText;
  date: string;
  image: string;
}

export interface EditableLibrarySettings {
  phonePrimary: string;
  phoneSecondary: string;
  email: string;
  bookFundTotal: string;
  annualReaders: string;
  readingRoomsCount: string;
  ecatalogUrl: string;
  directorNote: LocalizedText;
}

export interface CourseEnrollment {
  id: string;
  courseId: string;
  courseTitle: string;
  fullName: string;
  age: string;
  phone: string;
  preferredLanguage: Language;
  notes: string;
  createdAt: string;
}

export interface LibraryDatabase {
  courses: CourseItem[];
  events: EventItem[];
  books: BookItem[];
  gallery: GalleryItem[];
  settings: EditableLibrarySettings;
  enrollments: CourseEnrollment[];
}
