import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import type { EduTrack } from '../src/types/education.ts';

const originalCwd = process.cwd();
const originalDatabaseUrl = process.env.DATABASE_URL;
const originalNodeEnv = process.env.NODE_ENV;
const originalStorageDriver = process.env.STORAGE_DRIVER;
const originalGithubToken = process.env.GITHUB_TOKEN;
const testRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'kayan-education-db-'));
const testDataDir = path.join(testRoot, 'data');
fs.mkdirSync(testDataDir, { recursive: true });
fs.writeFileSync(path.join(testDataDir, 'store.json'), JSON.stringify({
  applications: [],
  products: [{ id: 'preserve-product', slug: 'preserve-product' }],
  productFiles: [],
  releases: [],
  screenshots: [],
  media: [],
  admins: [],
  sessions: [],
  activityLogs: [],
  users: [{
    id: 'existing-user',
    email: 'existing@example.test',
    displayName: 'Existing User',
    createdAt: '2026-01-01T00:00:00.000Z'
  }],
  eduEnrollments: [{
    id: 'existing-enrollment',
    userId: 'existing-user',
    trackId: 'track_kali_cyber',
    enrolledAt: '2026-01-02T00:00:00.000Z',
    lastAccessedAt: '2026-01-02T00:00:00.000Z',
    status: 'IN_PROGRESS'
  }]
}));
process.env.NODE_ENV = 'test';
process.env.STORAGE_DRIVER = 'local';
process.env.GITHUB_TOKEN = '';
delete process.env.DATABASE_URL;
process.chdir(testRoot);

const databaseModuleUrl = new URL('../src/server/db.ts', import.meta.url).href;
const { db: database } = await import(databaseModuleUrl);
await database.initialize();

after(() => {
  process.chdir(originalCwd);
  fs.rmSync(testRoot, { recursive: true, force: true });
  if (originalDatabaseUrl === undefined) delete process.env.DATABASE_URL;
  else process.env.DATABASE_URL = originalDatabaseUrl;
  if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = originalNodeEnv;
  if (originalStorageDriver === undefined) delete process.env.STORAGE_DRIVER;
  else process.env.STORAGE_DRIVER = originalStorageDriver;
  if (originalGithubToken === undefined) delete process.env.GITHUB_TOKEN;
  else process.env.GITHUB_TOKEN = originalGithubToken;
});

test('JSON education storage seeds defaults, preserves store data, and enforces learner rules', async () => {
  const tracks = await database.getEduTracks();
  assert.equal(tracks.length, 1);
  const track = tracks[0] as EduTrack;
  assert.equal((await database.getUserEnrollment('existing-user', track.id))?.id, 'existing-enrollment');
  assert.ok(track.stages?.length);
  const lessons = track.stages!.flatMap(stage => stage.lessons || []);
  assert.ok(lessons.length > 0);

  const hiddenLesson = lessons[0];
  await database.createOrUpdateLesson({ ...hiddenLesson, isPublished: false });
  assert.equal(await database.getEduLessonBySlug(track.slug, hiddenLesson.slug), null);
  await database.createOrUpdateLesson({ ...hiddenLesson, isPublished: true });
  assert.ok(await database.getEduLessonBySlug(track.slug, hiddenLesson.slug));

  const firstEnrollment = await database.enrollUserInTrack('student-test', track.id);
  const secondEnrollment = await database.enrollUserInTrack('student-test', track.id);
  assert.equal(secondEnrollment.id, firstEnrollment.id);
  await assert.rejects(
    database.recordLessonProgress('student-test', track.id, 'wrong-stage', hiddenLesson.id, true),
    /غير متطابقة/
  );

  const finalAssessment = (await database.getEduAssessments(track.id)).find((item: { isFinal: boolean }) => item.isFinal);
  assert.ok(finalAssessment);
  const answers = Object.fromEntries(finalAssessment.questions.map((question: { id: string; correctOptionId: string }) => [question.id, question.correctOptionId]));
  const attempt = await database.recordAssessmentAttempt('student-test', finalAssessment.id, answers);
  assert.equal(attempt.attempt.passed, true);
  await assert.rejects(
    database.issueCertificate('student-test', track.id, 'Test Student'),
    /80%/
  );

  for (const lesson of lessons.slice(0, Math.ceil(lessons.length * 0.8))) {
    await database.recordLessonProgress('student-test', track.id, lesson.stageId, lesson.id, true);
  }
  const progress = await database.getUserTrackProgress('student-test', track.id);
  assert.equal(progress?.passedFinalExam, true);
  assert.ok((progress?.progressPercentage || 0) >= 80);

  const certificate = await database.issueCertificate('student-test', track.id, 'Test Student');
  assert.equal(certificate.finalScore, attempt.attempt.percentage);
  assert.equal((await database.getCertificateByCode(certificate.certificateCode.toLowerCase()))?.id, certificate.id);
  assert.equal((await database.issueCertificate('student-test', track.id, 'Ignored Name')).id, certificate.id);

  const stats = await database.getEduAdminStats();
  assert.equal(stats.quizAttempts, 1);
  assert.equal(stats.certificatesIssued, 1);
  const savedData = JSON.parse(fs.readFileSync(path.join(testDataDir, 'store.json'), 'utf-8'));
  assert.equal(savedData.products[0].id, 'preserve-product');
  assert.equal(savedData.eduEnrollments[0].id, 'existing-enrollment');
  assert.ok(savedData.eduTracks.length);
  assert.ok(savedData.eduCertificates.length);
});
