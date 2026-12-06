import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { INITIAL_LIBRARY_DB } from './server/seedData.ts';
import type {
  BookItem,
  CourseEnrollment,
  CourseItem,
  EditableLibrarySettings,
  EventItem,
  GalleryItem,
  LibraryDatabase,
} from './src/types.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const DB_PATH = path.resolve(DATA_DIR, 'library-db.json');

function ensureDatabase(): LibraryDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_LIBRARY_DB, null, 2), 'utf-8');
    return structuredClone(INITIAL_LIBRARY_DB);
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as LibraryDatabase;
    return {
      ...INITIAL_LIBRARY_DB,
      ...parsed,
      settings: {
        ...INITIAL_LIBRARY_DB.settings,
        ...(parsed.settings ?? {}),
      },
    };
  } catch {
    fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_LIBRARY_DB, null, 2), 'utf-8');
    return structuredClone(INITIAL_LIBRARY_DB);
  }
}

function saveDatabase(db: LibraryDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

async function createServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '10mb' }));

  app.get('/api/library', (_req, res) => {
    const db = ensureDatabase();
    res.json(db);
  });

  app.post('/api/courses', (req, res) => {
    const db = ensureDatabase();
    const payload = req.body as Omit<CourseItem, 'id'>;
    if (!payload?.title?.ru && !payload?.title?.ky && !payload?.title?.en) {
      res.status(400).json({ error: 'Course title is required.' });
      return;
    }
    const newCourse: CourseItem = {
      ...payload,
      id: `course-${Date.now()}`,
      image: payload.image || '/src/assets/images/hero_chuy_library_1796286139671.jpg',
    };
    db.courses.unshift(newCourse);
    saveDatabase(db);
    res.status(201).json(newCourse);
  });

  app.post('/api/events', (req, res) => {
    const db = ensureDatabase();
    const payload = req.body as Omit<EventItem, 'id'>;
    if (!payload?.title?.ru && !payload?.title?.ky && !payload?.title?.en) {
      res.status(400).json({ error: 'Event title is required.' });
      return;
    }
    const newEvent: EventItem = {
      ...payload,
      id: `evt-${Date.now()}`,
      image: payload.image || '/src/assets/images/event_book_exhibition_1796286141782.jpg',
    };
    db.events.unshift(newEvent);
    saveDatabase(db);
    res.status(201).json(newEvent);
  });

  app.post('/api/gallery', (req, res) => {
    const db = ensureDatabase();
    const payload = req.body as Omit<GalleryItem, 'id'>;
    if (!payload?.image) {
      res.status(400).json({ error: 'Gallery photo is required.' });
      return;
    }
    const newPhoto: GalleryItem = {
      ...payload,
      id: `gal-${Date.now()}`,
    };
    db.gallery.unshift(newPhoto);
    saveDatabase(db);
    res.status(201).json(newPhoto);
  });

  app.post('/api/books', (req, res) => {
    const db = ensureDatabase();
    const payload = req.body as Omit<BookItem, 'id'>;
    if (!payload?.title || !payload?.author) {
      res.status(400).json({ error: 'Book title and author are required.' });
      return;
    }
    const newBook: BookItem = {
      ...payload,
      id: `bk-${Date.now()}`,
      available: payload.available ?? true,
    };
    db.books.unshift(newBook);
    saveDatabase(db);
    res.status(201).json(newBook);
  });

  app.post('/api/enrollments', (req, res) => {
    const db = ensureDatabase();
    const payload = req.body as Omit<CourseEnrollment, 'id' | 'createdAt'>;
    if (!payload?.fullName || !payload?.phone || !payload?.courseId) {
      res.status(400).json({ error: 'Full name, phone, and course are required.' });
      return;
    }
    const enrollment: CourseEnrollment = {
      ...payload,
      id: `enr-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    db.enrollments.unshift(enrollment);
    saveDatabase(db);
    res.status(201).json(enrollment);
  });

  app.patch('/api/settings', (req, res) => {
    const db = ensureDatabase();
    const updates = req.body as Partial<EditableLibrarySettings>;
    db.settings = {
      ...db.settings,
      ...updates,
      directorNote: {
        ...db.settings.directorNote,
        ...(updates.directorNote ?? {}),
      },
    };
    saveDatabase(db);
    res.json(db.settings);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Chuy Library server listening on http://localhost:${PORT}`);
  });
}

createServer();
