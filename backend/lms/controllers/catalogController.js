// Public catalogue + learner area (my courses, progress, orders).
const { Course, Material, Enrollment, Progress, Order } = require('../models');
const {
  asyncHandler,
  httpError,
  isId,
  escapeRegex,
  courseStats,
  coursePublicCard,
  publicCurriculum,
  findActiveEnrollment,
  lockedMaterials,
  assertUnlocked,
  recomputeProgress,
  materialContent,
} = require('../helpers');
const { gradeQuiz, quizForLearner, pickResponses } = require('../interactive');

const findPublishedBySlug = async (slug) => {
  const course = await Course.findOne({ slug: String(slug).toLowerCase(), status: 'published' });
  if (!course) throw httpError(404, 'Course not found');
  return course;
};

// GET /courses?search=&category=
exports.listCourses = asyncHandler(async (req, res) => {
  const q = { status: 'published' };
  if (req.query.category) q.category = String(req.query.category);
  if (req.query.search) {
    const re = new RegExp(escapeRegex(String(req.query.search).slice(0, 80)), 'i');
    q.$or = [{ title: re }, { shortDescription: re }, { category: re }, { tags: re }];
  }
  const courses = await Course.find(q).sort({ publishedAt: -1 }).limit(200);
  const stats = await courseStats(courses.map((c) => c._id));
  const [cards, categories] = await Promise.all([
    Promise.all(courses.map((c) => coursePublicCard(req, c, stats))),
    Course.distinct('category', { status: 'published', category: { $nin: [null, ''] } }),
  ]);
  res.json({ courses: cards, categories });
});

// GET /courses/:slug
exports.getCourse = asyncHandler(async (req, res) => {
  const course = await findPublishedBySlug(req.params.slug);
  const stats = await courseStats([course._id]);
  const [card, curriculum, enrollment] = await Promise.all([
    coursePublicCard(req, course, stats),
    publicCurriculum(course._id),
    req.learner ? findActiveEnrollment(req.learner._id, course._id) : null,
  ]);
  res.json({ course: { ...card, description: course.description, curriculum }, enrolled: !!enrollment });
});

// GET /courses/:slug/materials/:materialId — preview materials are open to everyone,
// everything else needs an active enrollment.
exports.accessMaterial = asyncHandler(async (req, res) => {
  if (!isId(req.params.materialId)) throw httpError(404, 'Material not found');
  const course = await findPublishedBySlug(req.params.slug);
  const material = await Material.findOne({ _id: req.params.materialId, course: course._id });
  if (!material) throw httpError(404, 'Material not found');

  if (!material.isPreview) {
    if (!req.learner) throw httpError(401, 'Please sign in to access this material');
    const enrollment = await findActiveEnrollment(req.learner._id, course._id);
    if (!enrollment) throw httpError(403, 'Purchase this course to access this material');
    await assertUnlocked(req.learner._id, material);
    enrollment.lastAccessedAt = new Date();
    await enrollment.save();
  }
  res.json({ material: await materialContent(req, material) });
});

// POST /courses/:slug/enroll-free
exports.enrollFree = asyncHandler(async (req, res) => {
  const course = await findPublishedBySlug(req.params.slug);
  if (!course.isFree) throw httpError(400, 'This course must be purchased');
  const existing = await Enrollment.findOne({ learner: req.learner._id, course: course._id });
  if (existing && existing.isActive()) return res.json({ enrolled: true });
  if (existing && existing.status === 'revoked') throw httpError(403, 'Your access to this course was removed. Please contact support.');
  await Enrollment.findOneAndUpdate(
    { learner: req.learner._id, course: course._id },
    { $set: { status: 'active', source: 'free', accessExpiresAt: null } },
    { upsert: true }
  );
  res.status(201).json({ enrolled: true });
});

// ── Learner area ────────────────────────────────────────────────────────────

// GET /me/courses
exports.myCourses = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ learner: req.learner._id, status: 'active' })
    .sort({ lastAccessedAt: -1, createdAt: -1 })
    .populate('course');
  const live = enrollments.filter((e) => e.course && e.isActive() && e.course.status !== 'draft');
  const stats = await courseStats(live.map((e) => e.course._id));
  const courses = await Promise.all(
    live.map(async (e) => ({
      ...(await coursePublicCard(req, e.course, stats)),
      progressPercent: e.progressPercent,
      enrolledAt: e.createdAt,
      lastAccessedAt: e.lastAccessedAt,
      accessExpiresAt: e.accessExpiresAt,
    }))
  );
  res.json({ courses });
});

// GET /me/courses/:slug — curriculum plus per-material progress. Archived courses stay
// available to people who already own them.
exports.myCourse = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: String(req.params.slug).toLowerCase(), status: { $ne: 'draft' } });
  if (!course) throw httpError(404, 'Course not found');
  const enrollment = await findActiveEnrollment(req.learner._id, course._id);
  if (!enrollment) throw httpError(403, 'You are not enrolled in this course');

  const [curriculum, locked, progress] = await Promise.all([
    publicCurriculum(course._id),
    lockedMaterials(req.learner._id, course._id),
    Progress.find({ learner: req.learner._id, course: course._id }).lean(),
  ]);
  const byMaterial = new Map(progress.map((p) => [String(p.material), p]));
  curriculum.forEach((s) =>
    s.materials.forEach((m) => {
      const p = byMaterial.get(String(m._id));
      m.completed = !!(p && p.completed);
      m.locked = locked.has(String(m._id));
      m.lastPositionSec = p ? p.lastPositionSec : undefined;
    })
  );
  res.json({
    course: { _id: course._id, title: course.title, slug: course.slug, description: course.description, curriculum },
    progressPercent: enrollment.progressPercent,
  });
});

// GET /me/materials/:id — content for an owned course (works for archived courses too).
exports.myMaterial = asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw httpError(404, 'Material not found');
  const material = await Material.findById(req.params.id);
  if (!material) throw httpError(404, 'Material not found');
  const enrollment = await findActiveEnrollment(req.learner._id, material.course);
  if (!enrollment) throw httpError(403, 'You are not enrolled in this course');
  await assertUnlocked(req.learner._id, material);
  enrollment.lastAccessedAt = new Date();
  await enrollment.save();
  const progress = await Progress.findOne({ learner: req.learner._id, material: material._id });
  res.json({ material: await materialContent(req, material, { progress }) });
});

// Loads a material the learner owns and has unlocked.
const loadOwnMaterial = async (req, type) => {
  if (!isId(req.params.id)) throw httpError(404, 'Material not found');
  const material = await Material.findById(req.params.id);
  if (!material || (type && material.type !== type)) throw httpError(404, 'Material not found');
  if (!(await findActiveEnrollment(req.learner._id, material.course))) throw httpError(403, 'You are not enrolled in this course');
  await assertUnlocked(req.learner._id, material);
  return material;
};

// PUT /me/materials/:id/responses { responses: { fieldId: text } } — micro-activity answers.
exports.saveResponses = asyncHandler(async (req, res) => {
  const material = await loadOwnMaterial(req, 'lesson');
  const set = { course: material.course };
  Object.entries(pickResponses(material.blocks, req.body.responses)).forEach(([id, v]) => {
    set[`responses.${id}`] = v;
  });
  await Progress.updateOne({ learner: req.learner._id, material: material._id }, { $set: set }, { upsert: true });
  res.json({ saved: true });
});

// POST /me/materials/:id/quiz { answers: [optionIndex, ...] } — marked here, never in the browser.
// Below the pass mark only the score comes back; the answers open once the quiz is passed.
exports.submitQuiz = asyncHandler(async (req, res) => {
  const material = await loadOwnMaterial(req, 'quiz');
  const key = { learner: req.learner._id, material: material._id };
  const before = await Progress.findOne(key);
  if (before && before.quiz && before.quiz.passedAt) throw httpError(409, 'You have already passed this quiz');

  const { score, passed } = gradeQuiz(material.quiz, req.body.answers);
  const set = { course: material.course };
  if (passed) Object.assign(set, { completed: true, 'quiz.passedAt': new Date(), 'quiz.passedAnswers': req.body.answers });
  const progress = await Progress.findOneAndUpdate(
    key,
    { $set: set, $inc: { 'quiz.attempts': 1 }, $max: { 'quiz.bestScore': score } },
    { upsert: true, new: true }
  );
  const progressPercent = await recomputeProgress(req.learner._id, material.course);
  res.json({ score, passed, progressPercent, quiz: quizForLearner(material.quiz, progress) });
});

// POST /me/materials/:id/progress { completed?, lastPositionSec? }
exports.saveProgress = asyncHandler(async (req, res) => {
  const material = await loadOwnMaterial(req);
  if (material.type === 'quiz') throw httpError(400, 'A quiz is completed by passing it');

  const set = {};
  if (typeof req.body.completed === 'boolean') set.completed = req.body.completed;
  const pos = Number(req.body.lastPositionSec);
  if (Number.isFinite(pos) && pos >= 0) set.lastPositionSec = Math.floor(pos);

  await Progress.findOneAndUpdate(
    { learner: req.learner._id, material: material._id },
    { $set: { ...set, course: material.course } },
    { upsert: true }
  );
  const progressPercent = await recomputeProgress(req.learner._id, material.course);
  res.json({ progressPercent });
});

// GET /me/orders
exports.myOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ learner: req.learner._id, status: { $ne: 'pending' } })
    .sort({ createdAt: -1 })
    .limit(100)
    .populate('items.course', 'slug')
    .lean();
  res.json({
    orders: orders.map((o) => ({
      _id: o._id,
      orderNumber: o.orderNumber,
      status: o.status,
      total: o.total,
      currency: o.currency,
      amountRefunded: o.amountRefunded,
      createdAt: o.createdAt,
      paidAt: o.paidAt,
      items: o.items.map((i) => ({ title: i.titleSnapshot, unitAmount: i.unitAmount, slug: i.course && i.course.slug })),
    })),
  });
});
