// Interactive lessons (content blocks + micro-activities) and quizzes.
//
// Lesson blocks:
//   text      { text }                      "## heading", "- bullet" and "**bold**" are supported
//   image     { storageKey | asset, alt }   asset = picture shipped with a module template
//   table     { rows: [[cell, ...], ...] }  first row is the header
//   activity  { title, prompt, fields: [{ id, label }] }   learners type into the fields
//   reveal    { title, text }               hidden until the learner uncovers it
//
// Quiz: { passMark, questions: [{ prompt, options: [..], correct: index }] }
// Correct answers are only ever sent to a learner who has passed.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const storage = require('./services/storage');

const ASSET_ROOT = path.join(__dirname, 'templates', 'assets');
const ASSET_RE = /^[a-z0-9-]+\/[a-z0-9-]+\.(jpg|png)$/;
const MAX_RESPONSE = 5000;

const bad = (message) => Object.assign(new Error(message), { status: 400 });
const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

const normalizeBlocks = async (input, courseId) => {
  if (!Array.isArray(input) || input.length === 0) throw bad('Add at least one content block');
  if (input.length > 60) throw bad('A lesson can have at most 60 blocks');
  const used = new Set();
  // Ids must stay the same between edits: learners' saved answers are stored against them.
  const idFor = (wanted) => {
    const id = /^[a-zA-Z0-9-]{1,40}$/.test(wanted || '') && !used.has(wanted) ? wanted : crypto.randomUUID();
    used.add(id);
    return id;
  };

  const blocks = [];
  for (const [i, b] of input.entries()) {
    const at = `Block ${i + 1}`;
    const type = b && b.type;
    if (type === 'text') {
      const text = clean(b.text, 20000);
      if (!text) throw bad(`${at}: write some text or remove the block`);
      blocks.push({ id: idFor(b.id), type, text });
    } else if (type === 'image') {
      const image = { id: idFor(b.id), type, alt: clean(b.alt, 300) };
      if (b.asset) {
        if (!ASSET_RE.test(b.asset) || !fs.existsSync(path.join(ASSET_ROOT, b.asset))) throw bad(`${at}: picture not found`);
        image.asset = b.asset;
      } else {
        if (!storage.keyBelongsToCourse(b.storageKey, courseId)) throw bad(`${at}: please upload a picture`);
        if (!(await storage.statObject(b.storageKey))) throw bad(`${at}: picture not found — please upload it again`);
        image.storageKey = b.storageKey;
      }
      blocks.push(image);
    } else if (type === 'table') {
      const rows = (Array.isArray(b.rows) ? b.rows : []).slice(0, 50).map((r) => (Array.isArray(r) ? r : []).slice(0, 8).map((c) => clean(c, 2000)));
      const width = Math.max(0, ...rows.map((r) => r.length));
      if (rows.length < 2 || !width) throw bad(`${at}: a table needs a header row and at least one more row`);
      blocks.push({ id: idFor(b.id), type, rows: rows.map((r) => Array.from({ length: width }, (_, c) => r[c] || '')) });
    } else if (type === 'activity') {
      const fields = (Array.isArray(b.fields) ? b.fields : []).slice(0, 20).map((f) => ({ id: idFor(f && f.id), label: clean(f && f.label, 500) }));
      const prompt = clean(b.prompt, 5000);
      if (!prompt) throw bad(`${at}: write the activity instructions`);
      if (!fields.length) throw bad(`${at}: add at least one answer box`);
      blocks.push({ id: idFor(b.id), type, title: clean(b.title, 200) || 'Micro-activity', prompt, fields });
    } else if (type === 'reveal') {
      const text = clean(b.text, 10000);
      if (!text) throw bad(`${at}: write the hidden answer`);
      blocks.push({ id: idFor(b.id), type, title: clean(b.title, 200) || 'Show answer', text });
    } else {
      throw bad(`${at}: unknown block type`);
    }
  }
  return blocks;
};

const normalizeQuiz = (input) => {
  const list = input && Array.isArray(input.questions) ? input.questions : [];
  if (!list.length) throw bad('Add at least one question');
  if (list.length > 100) throw bad('A quiz can have at most 100 questions');
  const questions = list.map((q, i) => {
    const prompt = clean(q && q.prompt, 1000);
    const options = (q && Array.isArray(q.options) ? q.options : []).map((o) => clean(o, 500));
    const correct = Number(q && q.correct);
    if (!prompt) throw bad(`Question ${i + 1}: write the question`);
    if (options.length < 2 || options.length > 8 || options.some((o) => !o)) throw bad(`Question ${i + 1}: fill in 2 to 8 answer options`);
    if (q.correct === null || q.correct === '' || !Number.isInteger(correct) || correct < 0 || correct >= options.length) {
      throw bad(`Question ${i + 1}: choose the correct answer`);
    }
    return { prompt, options, correct };
  });
  const passMark = Number(input.passMark);
  if (!Number.isInteger(passMark) || passMark < 1 || passMark > questions.length) {
    throw bad(`The pass mark must be between 1 and ${questions.length}`);
  }
  return { passMark, questions };
};

const blockImageKeys = (material) =>
  ((material && material.blocks) || []).filter((b) => b.type === 'image' && b.storageKey).map((b) => b.storageKey);

// Blocks with ready-to-use picture links. Storage keys are only kept for admins.
const blocksForClient = (blocks, apiBase, { admin = false } = {}) =>
  Promise.all(
    (blocks || []).map(async (b) => {
      if (b.type !== 'image') return b;
      const url = b.asset
        ? `${apiBase}/api/lms/template-assets/${b.asset}`
        : await storage.getDownloadUrl({ key: b.storageKey, fileName: 'picture', inline: true, apiBase });
      return admin ? { ...b, url } : { id: b.id, type: b.type, alt: b.alt, url };
    })
  );

// What a learner may see: no correct answers until they have passed.
const quizForLearner = (quiz, progress) => {
  const state = (progress && progress.quiz) || {};
  const passed = !!state.passedAt;
  return {
    passMark: quiz.passMark,
    total: quiz.questions.length,
    questions: quiz.questions.map((q) => ({ prompt: q.prompt, options: q.options })),
    passed,
    attempts: state.attempts || 0,
    bestScore: state.bestScore || 0,
    ...(passed ? { correct: quiz.questions.map((q) => q.correct), given: state.passedAnswers || [] } : {}),
  };
};

const gradeQuiz = (quiz, answers) => {
  const { questions, passMark } = quiz;
  const valid =
    Array.isArray(answers) &&
    answers.length === questions.length &&
    answers.every((a, i) => Number.isInteger(a) && a >= 0 && a < questions[i].options.length);
  if (!valid) throw bad('Please answer every question');
  const score = questions.filter((q, i) => q.correct === answers[i]).length;
  return { score, passed: score >= passMark };
};

// Keeps only answers to boxes that exist in this lesson.
const pickResponses = (blocks, responses) => {
  const ids = new Set((blocks || []).flatMap((b) => (b.type === 'activity' ? b.fields.map((f) => f.id) : [])));
  const out = {};
  Object.entries(responses && typeof responses === 'object' ? responses : {}).forEach(([id, v]) => {
    if (ids.has(id) && typeof v === 'string') out[id] = v.slice(0, MAX_RESPONSE);
  });
  return out;
};

module.exports = { ASSET_ROOT, normalizeBlocks, normalizeQuiz, blockImageKeys, blocksForClient, quizForLearner, gradeQuiz, pickResponses };
