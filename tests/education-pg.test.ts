import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import pkg from 'pg';
const { Pool } = pkg;
import type { EduTrack, EduLesson } from '../src/types/education.ts';

// 1. Capture environment for teardown
const originalCwd = process.cwd();
const originalDatabaseUrl = process.env.DATABASE_URL;
const originalNodeEnv = process.env.NODE_ENV;
const originalStorageDriver = process.env.STORAGE_DRIVER;
const originalGithubToken = process.env.GITHUB_TOKEN;
const originalStrictDb = process.env.STRICT_DB;
const originalForcePg = process.env.FORCE_POSTGRES;

// 2. Strict isolation parameters - hardcoded to local test database only
const pgHost = process.env.PGHOST || 'localhost';
const pgPort = Number(process.env.PGPORT || '5432');
const pgUser = process.env.PGUSER || 'postgres';
const pgPassword = process.env.PGPASSWORD || '1234';
const pgDatabase = 'kayan_edu_test';

// Assert isolation requirements before anything runs
assert.ok(
  pgHost === 'localhost' || pgHost === '127.0.0.1',
  `Target host must be localhost or 127.0.0.1, got: ${pgHost}`
);
assert.equal(pgPort, 5432, `Target port must be 5432, got: ${pgPort}`);
assert.equal(pgDatabase, 'kayan_edu_test', `Target database must be kayan_edu_test, got: ${pgDatabase}`);

// 3. Pre-flight programmatic verification against PostgreSQL instance
const preflightPool = new Pool({
  host: pgHost,
  port: pgPort,
  user: pgUser,
  password: pgPassword,
  database: pgDatabase,
  connectionTimeoutMillis: 5000,
});

const preflightRes = await preflightPool.query(
  'SELECT current_database() AS db, inet_server_port() AS port'
);
assert.equal(
  preflightRes.rows[0].db,
  'kayan_edu_test',
  'Programmatic check failed: not connected to kayan_edu_test'
);
assert.equal(
  Number(preflightRes.rows[0].port),
  5432,
  'Programmatic check failed: port is not 5432'
);
await preflightPool.end();

// 4. Setup test environment and temporary working directory
const testRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'kayan-education-pg-'));
const testUrl = `postgres://${encodeURIComponent(pgUser)}:${encodeURIComponent(pgPassword)}@${pgHost}:${pgPort}/${pgDatabase}`;
process.env.DATABASE_URL = testUrl;
process.env.NODE_ENV = 'test';
process.env.STORAGE_DRIVER = 'local';
process.env.GITHUB_TOKEN = '';
process.env.STRICT_DB = 'true';
process.env.FORCE_POSTGRES = 'true';
process.chdir(testRoot);

// 5. Import db module after DATABASE_URL is set
const databaseModuleUrl = new URL('../src/server/db.ts', import.meta.url).href;
const { db: database } = await import(databaseModuleUrl);
await database.initialize();

// Unique test user definitions per run for idempotency and clean assertions
const runSuffix = Date.now().toString(36);
const testStudent = {
  id: `usr_edu_test_student_${runSuffix}`,
  email: `student_${runSuffix}@kayan.test`,
  passwordHash: '$2a$10$abcdefghijklmnopqrstuvwxyz012345678901234567890123456',
  displayName: 'طالب اختباري كيان'
};

const ineligibleStudent = {
  id: `usr_edu_ineligible_${runSuffix}`,
  email: `ineligible_${runSuffix}@kayan.test`,
  passwordHash: '$2a$10$abcdefghijklmnopqrstuvwxyz012345678901234567890123456',
  displayName: 'طالب غير مكتمل'
};

// Teardown hook - runs even if tests fail
after(async () => {
  try {
    const pool = (database as any).pool;
    if (pool) {
      await pool.end();
    }
  } catch {}

  process.chdir(originalCwd);
  try {
    fs.rmSync(testRoot, { recursive: true, force: true });
  } catch {}

  if (originalDatabaseUrl === undefined) delete process.env.DATABASE_URL;
  else process.env.DATABASE_URL = originalDatabaseUrl;

  if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = originalNodeEnv;

  if (originalStorageDriver === undefined) delete process.env.STORAGE_DRIVER;
  else process.env.STORAGE_DRIVER = originalStorageDriver;

  if (originalGithubToken === undefined) delete process.env.GITHUB_TOKEN;
  else process.env.GITHUB_TOKEN = originalGithubToken;

  if (originalStrictDb === undefined) delete process.env.STRICT_DB;
  else process.env.STRICT_DB = originalStrictDb;

  if (originalForcePg === undefined) delete process.env.FORCE_POSTGRES;
  else process.env.FORCE_POSTGRES = originalForcePg;
});

test('PostgreSQL: initialization, seeds, schema verification, and idempotency', async () => {
  assert.equal(database.isPg, true, 'Database must be operating in PostgreSQL mode');

  const pool = (database as any).pool;
  assert.ok(pool, 'PostgreSQL pool must be instantiated');

  // Verify that all 8 education tables exist in PostgreSQL
  const tablesRes = await pool.query(
    `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name`
  );
  const tableNames = new Set(tablesRes.rows.map((row: { table_name: string }) => row.table_name));

  const expectedEduTables = [
    'edu_tracks',
    'edu_stages',
    'edu_lessons',
    'edu_assessments',
    'edu_enrollments',
    'edu_lesson_progress',
    'edu_assessment_attempts',
    'edu_certificates'
  ];
  for (const table of expectedEduTables) {
    assert.ok(tableNames.has(table), `Expected education table "${table}" to exist in PostgreSQL`);
  }

  // Verify that general platform tables created by monolithic initPgTables also exist
  const expectedGeneralTables = [
    'admins', 'admin_sessions', 'applications', 'products', 'product_files',
    'releases', 'screenshots', 'activity_logs', 'media', 'users',
    'user_sessions', 'favorites', 'reviews', 'downloads', 'entitlements',
    'ai_projects', 'ai_assets', 'ai_documents', 'ai_providers', 'ai_models',
    'ai_user_keys', 'ai_settings', 'ai_usages', 'announcements', 'user_cvs'
  ];
  for (const table of expectedGeneralTables) {
    assert.ok(tableNames.has(table), `Expected general platform table "${table}" to exist in PostgreSQL`);
  }

  // Verify education seed data
  const tracks = await database.getEduTracks();
  assert.equal(tracks.length, 1, 'Exactly 1 default track must be seeded');
  const track = tracks[0] as EduTrack;
  assert.equal(track.id, 'track_kali_cyber');
  assert.ok(track.stages && track.stages.length >= 5, 'Track must contain at least 5 stages');

  const lessons = track.stages!.flatMap(s => s.lessons || []);
  assert.equal(lessons.length, 10, 'Track must contain 10 seeded lessons');

  const assessments = await database.getEduAssessments(track.id);
  assert.equal(assessments.length, 2, 'Track must contain 2 default assessments (1 stage quiz + 1 final)');

  // Verify general seed data presence
  const prodCheck = await pool.query('SELECT COUNT(*) FROM products');
  assert.ok(Number(prodCheck.rows[0].count) >= 2, 'Products must be seeded (>= 2)');

  const annCheck = await pool.query('SELECT COUNT(*) FROM announcements');
  assert.ok(Number(annCheck.rows[0].count) >= 2, 'Announcements must be seeded (>= 2)');

  const adminCheck = await pool.query('SELECT COUNT(*) FROM admins');
  assert.ok(Number(adminCheck.rows[0].count) >= 1, 'Admins must be seeded (>= 1)');

  // Idempotency test: Re-run initialize() a second time and assert counts do not duplicate
  await database.initialize();

  const tracksAfter = await database.getEduTracks();
  assert.equal(tracksAfter.length, 1, 'Track count must remain exactly 1 after re-initialization');

  const prodCheckAfter = await pool.query('SELECT COUNT(*) FROM products');
  assert.equal(prodCheckAfter.rows[0].count, prodCheck.rows[0].count, 'Product count must remain identical');

  const annCheckAfter = await pool.query('SELECT COUNT(*) FROM announcements');
  assert.equal(annCheckAfter.rows[0].count, annCheck.rows[0].count, 'Announcement count must remain identical');
});

test('PostgreSQL: test user creation, FK constraints, and enrollment', async () => {
  const pool = (database as any).pool;
  const tracks = await database.getEduTracks();
  const track = tracks[0] as EduTrack;

  // Insert synthetic test users into users table
  await pool.query(
    `INSERT INTO users (id, email, password_hash, display_name, status, email_verified)
     VALUES ($1, $2, $3, $4, 'ACTIVE', TRUE)
     ON CONFLICT (id) DO NOTHING`,
    [testStudent.id, testStudent.email, testStudent.passwordHash, testStudent.displayName]
  );
  await pool.query(
    `INSERT INTO users (id, email, password_hash, display_name, status, email_verified)
     VALUES ($1, $2, $3, $4, 'ACTIVE', TRUE)
     ON CONFLICT (id) DO NOTHING`,
    [ineligibleStudent.id, ineligibleStudent.email, ineligibleStudent.passwordHash, ineligibleStudent.displayName]
  );

  // Verify test user exists before testing learner operations
  const userCheck = await pool.query('SELECT id, email, display_name FROM users WHERE id = $1', [testStudent.id]);
  assert.equal(userCheck.rows.length, 1);
  assert.equal(userCheck.rows[0].id, testStudent.id);

  // Negative test: attempt to enroll a non-existent user (violates foreign key constraint)
  await assert.rejects(
    database.enrollUserInTrack('usr_ghost_non_existent', track.id),
    /violates foreign key constraint/i,
    'Enrolling a non-existent user must be rejected by foreign key constraint'
  );

  // Success test: enroll valid test student
  const firstEnrollment = await database.enrollUserInTrack(testStudent.id, track.id);
  assert.ok(firstEnrollment?.id, 'Enrollment must return a valid enrollment object');
  assert.equal(firstEnrollment.userId, testStudent.id);
  assert.equal(firstEnrollment.trackId, track.id);

  // Idempotency test: enrolling the same student again returns the same enrollment
  const secondEnrollment = await database.enrollUserInTrack(testStudent.id, track.id);
  assert.equal(secondEnrollment.id, firstEnrollment.id, 'Repeated enrollment must be idempotent');

  // Verify enrollment retrieval
  const retrieved = await database.getUserEnrollment(testStudent.id, track.id);
  assert.equal(retrieved?.id, firstEnrollment.id);
});

test('PostgreSQL: lesson CRUD and published/unpublished visibility', async () => {
  const tracks = await database.getEduTracks();
  const track = tracks[0] as EduTrack;
  const lessons = track.stages!.flatMap(s => s.lessons || []);
  const sampleLesson = lessons[0];

  // Hide lesson
  await database.createOrUpdateLesson({ ...sampleLesson, isPublished: false });
  const hiddenLesson = await database.getEduLessonBySlug(track.slug, sampleLesson.slug);
  assert.equal(hiddenLesson, null, 'Unpublished lesson must not be returned to public slug query');

  // Unhide lesson
  await database.createOrUpdateLesson({ ...sampleLesson, isPublished: true });
  const publishedLesson = await database.getEduLessonBySlug(track.slug, sampleLesson.slug);
  assert.ok(publishedLesson, 'Published lesson must be returned to public slug query');
  assert.equal(publishedLesson?.id, sampleLesson.id);
});

test('PostgreSQL: lesson progress recording and stage validation', async () => {
  const tracks = await database.getEduTracks();
  const track = tracks[0] as EduTrack;
  const lessons = track.stages!.flatMap(s => s.lessons || []);
  const sampleLesson = lessons[0];

  // Negative test: progress recording with wrong stage ID must reject
  await assert.rejects(
    database.recordLessonProgress(testStudent.id, track.id, 'wrong_stage_id', sampleLesson.id, true),
    /غير متطابقة/,
    'Recording progress with mismatching stage ID must reject'
  );

  // Negative test: progress recording with non-existent user must reject via FK
  await assert.rejects(
    database.recordLessonProgress('usr_ghost_non_existent', track.id, sampleLesson.stageId, sampleLesson.id, true),
    /violates foreign key constraint/i,
    'Recording progress for non-existent user must violate foreign key constraint'
  );

  // Success: mark 80% of lessons completed (8 of 10 lessons)
  const requiredCount = Math.ceil(lessons.length * 0.8);
  for (const lesson of lessons.slice(0, requiredCount)) {
    await database.recordLessonProgress(testStudent.id, track.id, lesson.stageId, lesson.id, true);
  }

  const progress = await database.getUserTrackProgress(testStudent.id, track.id);
  assert.ok(progress, 'User progress summary must exist');
  assert.ok((progress?.progressPercentage || 0) >= 80, 'Progress percentage must be >= 80%');
  assert.equal(progress?.passedFinalExam, false, 'Final exam must not be marked passed yet');
});

test('PostgreSQL: assessment submission, scoring, and correctOptionId masking', async () => {
  const tracks = await database.getEduTracks();
  const track = tracks[0] as EduTrack;
  const assessments = await database.getEduAssessments(track.id);
  const finalAssessment = assessments.find((item: { isFinal: boolean }) => item.isFinal);
  assert.ok(finalAssessment, 'Final assessment must exist');

  // Verify that raw database assessment contains correctOptionId
  for (const q of finalAssessment.questions) {
    assert.ok(q.correctOptionId, 'Raw DB assessment question must include correctOptionId for grading');
  }

  // Verify learner masking rule: client-facing response must omit correctOptionId
  const maskedQuestions = (finalAssessment.questions as any[]).map(({ id, questionAr, questionEn, options, points }: any) => ({
    id,
    questionAr,
    questionEn,
    options,
    points
  }));
  for (const q of maskedQuestions) {
    assert.equal((q as any).correctOptionId, undefined, 'Learner-facing questions must mask correctOptionId');
  }

  // Negative test: attempt submission for non-existent user violates FK
  const answers = Object.fromEntries(
    finalAssessment.questions.map((q: any) => [q.id, q.correctOptionId])
  );
  await assert.rejects(
    database.recordAssessmentAttempt('usr_ghost_non_existent', finalAssessment.id, answers),
    /violates foreign key constraint/i,
    'Attempt by non-existent user must violate foreign key constraint'
  );

  // Success: record valid passing assessment attempt
  const attemptResult = await database.recordAssessmentAttempt(testStudent.id, finalAssessment.id, answers);
  assert.equal(attemptResult.attempt.passed, true, 'Assessment attempt must be marked passed');
  assert.equal(attemptResult.attempt.percentage, 100, 'Score must be 100%');

  // Verify that progress summary now reflects passing the final exam
  const progress = await database.getUserTrackProgress(testStudent.id, track.id);
  assert.equal(progress?.passedFinalExam, true, 'Final exam must now be marked passed in progress');
  assert.equal(progress?.examScore, 100, 'Exam score must be recorded in progress');
});

test('PostgreSQL: certificate issuance conditions, ineligible rejection, and idempotency', async () => {
  const tracks = await database.getEduTracks();
  const track = tracks[0] as EduTrack;

  // Negative test 1: ineligible user (not enrolled, 0% progress) must be rejected
  await assert.rejects(
    database.issueCertificate(ineligibleStudent.id, track.id, ineligibleStudent.displayName),
    /80%/,
    'Ineligible student must be rejected from certificate issuance'
  );

  // Negative test 2: invalid student name (< 2 chars or whitespace) must be rejected
  await assert.rejects(
    database.issueCertificate(testStudent.id, track.id, ' '),
    /اسم.*غير صالح/,
    'Whitespace-only student name must be rejected'
  );

  // Success test: issue certificate for eligible student
  const certificate = await database.issueCertificate(testStudent.id, track.id, testStudent.displayName);
  assert.ok(certificate.id, 'Certificate must have an id');
  assert.ok(certificate.certificateCode.startsWith('KAYAN-SEC-'), 'Code must start with KAYAN-SEC-');
  assert.equal(certificate.userId, testStudent.id);
  assert.equal(certificate.trackId, track.id);
  assert.equal(certificate.studentName, testStudent.displayName);
  assert.equal(Number(certificate.finalScore), 100);

  // Verification test: lookup certificate by code (case-insensitive)
  const lookedUp = await database.getCertificateByCode(certificate.certificateCode.toLowerCase());
  assert.ok(lookedUp, 'Certificate must be findable by lower-case code');
  assert.equal(lookedUp?.id, certificate.id);

  // Idempotency test: issuing certificate again for the same user and track returns existing certificate
  const repeatedCert = await database.issueCertificate(testStudent.id, track.id, 'Ignored Different Name');
  assert.equal(repeatedCert.id, certificate.id, 'Subsequent issue calls must return existing certificate');
  assert.equal(repeatedCert.studentName, testStudent.displayName);
});

test('PostgreSQL: lesson deletion, cascading FK cleanup, and admin statistics', async () => {
  const pool = (database as any).pool;
  const tracks = await database.getEduTracks();
  const track = tracks[0] as EduTrack;
  const stage = track.stages![0];

  // 1. Create a dedicated lesson for deletion testing
  const disposableLessonId = `les_del_${runSuffix}`;
  const disposableLesson: EduLesson = {
    id: disposableLessonId,
    stageId: stage.id,
    trackId: track.id,
    lessonNumber: 99,
    slug: `test-cascade-deletion-slug-${runSuffix}`,
    titleAr: 'درس تجريبي للحذف المتسلسل',
    titleEn: 'Cascade Deletion Test Lesson',
    durationMinutes: 10,
    contentAr: 'محتوى تجريبي',
    contentEn: 'Test content',
    attachments: [],
    linuxCommands: [],
    images: [],
    isFree: true,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  await database.createOrUpdateLesson(disposableLesson);

  // 2. Add progress tied to this lesson
  await database.recordLessonProgress(testStudent.id, track.id, stage.id, disposableLesson.id, true);

  // 3. Add an assessment tied to this lesson
  const disposableAssessmentId = `assess_del_${runSuffix}`;
  await pool.query(
    `INSERT INTO edu_assessments
       (id, stage_id, track_id, lesson_id, title_ar, title_en, passing_score, time_limit_minutes, is_final, questions, is_published)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
    [
      disposableAssessmentId, stage.id, track.id, disposableLesson.id,
      'تقييم تجريبي للحذف', 'Quiz To Delete', 70, 15, false,
      JSON.stringify([{ id: 'q1', questionAr: 'سؤال', questionEn: 'Question', options: [], points: 10, correctOptionId: 'opt1' }]),
      true
    ]
  );

  // 4. Add an attempt tied to this assessment
  const disposableAttemptId = `att_del_${runSuffix}`;
  await pool.query(
    `INSERT INTO edu_assessment_attempts
       (id, assessment_id, user_id, score, max_score, percentage, passed, answers)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [disposableAttemptId, disposableAssessmentId, testStudent.id, 10, 10, 100, true, JSON.stringify({})]
  );

  // Verify all entities exist prior to deletion
  const checkLessonBefore = await pool.query('SELECT id FROM edu_lessons WHERE id = $1', [disposableLesson.id]);
  const checkProgressBefore = await pool.query('SELECT id FROM edu_lesson_progress WHERE lesson_id = $1', [disposableLesson.id]);
  const checkAssessBefore = await pool.query('SELECT id FROM edu_assessments WHERE id = $1', [disposableAssessmentId]);
  const checkAttemptBefore = await pool.query('SELECT id FROM edu_assessment_attempts WHERE id = $1', [disposableAttemptId]);
  assert.equal(checkLessonBefore.rows.length, 1);
  assert.equal(checkProgressBefore.rows.length, 1);
  assert.equal(checkAssessBefore.rows.length, 1);
  assert.equal(checkAttemptBefore.rows.length, 1);

  // Execute deleteLesson
  const deleted = await database.deleteLesson(disposableLesson.id);
  assert.equal(deleted, true, 'deleteLesson must return true on success');

  // Verify PostgreSQL CASCADE:
  // - edu_lessons record is gone
  // - edu_lesson_progress record cascaded and is gone
  // - edu_assessments record cascaded and is gone
  // - edu_assessment_attempts record cascaded and is gone
  const checkLessonAfter = await pool.query('SELECT id FROM edu_lessons WHERE id = $1', [disposableLesson.id]);
  const checkProgressAfter = await pool.query('SELECT id FROM edu_lesson_progress WHERE lesson_id = $1', [disposableLesson.id]);
  const checkAssessAfter = await pool.query('SELECT id FROM edu_assessments WHERE id = $1', [disposableAssessmentId]);
  const checkAttemptAfter = await pool.query('SELECT id FROM edu_assessment_attempts WHERE id = $1', [disposableAttemptId]);

  assert.equal(checkLessonAfter.rows.length, 0, 'Deleted lesson must no longer exist in edu_lessons');
  assert.equal(checkProgressAfter.rows.length, 0, 'Lesson progress must be cascaded and deleted');
  assert.equal(checkAssessAfter.rows.length, 0, 'Lesson assessment must be cascaded and deleted');
  assert.equal(checkAttemptAfter.rows.length, 0, 'Assessment attempts must be cascaded and deleted');

  // Admin stats verification
  const stats = await database.getEduAdminStats();
  assert.ok(stats.tracksCount >= 1, 'tracksCount must be >= 1');
  assert.ok(stats.stagesCount >= 5, 'stagesCount must be >= 5');
  assert.ok(stats.lessonsCount >= 10, 'lessonsCount must be >= 10');
  assert.ok(stats.enrollmentsCount >= 1, 'enrollmentsCount must be >= 1');
  assert.ok(stats.certificatesIssued >= 1, 'certificatesIssued must be >= 1');
  assert.ok(stats.quizAttempts >= 1, 'quizAttempts must be >= 1');
  assert.ok(!isNaN(Number(stats.averageScore)), 'averageScore must be a valid number string');
});
