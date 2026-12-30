// The resources that were hardcoded in the page before it was managed from the admin
// panel. Their PDFs ship with the frontend (frontend/public).
const mongoose = require('mongoose');
const Resource = require('../models/Resource');

const STARTERS = [
  {
    key: 'a1-a2-grammar-workbook',
    title: 'A1 – A2 Grammar Workbook',
    file: 'A1 - A2 Grammar workbook (1).pdf',
    size: 34498938,
    category: 'Grammar Workbook',
    level: 'A1 – A2',
    description: 'Comprehensive grammar workbook covering foundational A1 and A2 CEFR structures, exercises, and practice activities.',
  },
  {
    key: 'a1-basic-grammar-sheets-primary',
    title: 'A1 Basic Grammar Sheets (Primary)',
    file: 'A1 Basic Grammar Sheets (Primary).pdf',
    size: 1581930,
    category: 'Primary Grammar',
    level: 'A1 • Primary',
    description: 'Printable basic grammar reference and practice sheets tailored for primary EAL and ELL learners.',
  },
  {
    key: 'context-clue-rules',
    title: 'Context Clue Rules',
    file: 'Context Clue Rules (1).pdf',
    size: 133341,
    category: 'Reading & Vocabulary',
    level: 'All Levels',
    description: 'Quick-reference guide to context clue strategies that help learners infer unfamiliar vocabulary while reading.',
  },
  {
    key: 'eal-scaffolds',
    title: 'EAL Scaffolds',
    file: 'EAL Scaffolds (1) (2).pdf (1).pdf',
    size: 101034,
    category: 'Teaching Scaffolds',
    level: 'EAL Support',
    description: 'Structured EAL scaffolding templates and language support frames for classroom instruction and assessment.',
  },
];

const seedStarterResources = async () => {
  await Resource.init(); // make sure the unique index exists first
  for (const s of STARTERS) {
    await Resource.updateOne(
      { builtInKey: s.key },
      {
        $setOnInsert: {
          title: s.title,
          description: s.description,
          category: s.category,
          level: s.level,
          status: 'published',
          featured: false,
          deletedAt: null,
          file: { staticPath: `/${encodeURIComponent(s.file)}`, name: s.file, ext: 'pdf', size: s.size },
        },
      },
      { upsert: true }
    );
  }
};

mongoose.connection.once('connected', () => {
  seedStarterResources().catch((err) => console.error('[resources] could not add starter resources:', err.message));
});
