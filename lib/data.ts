// Server-side data access layer for Next.js server components.
// Queries MongoDB directly — no API round-trip needed.
// Auth is bypassed: all queries use a hardcoded fake user ObjectId.

import { connectToDatabase } from './mongodb'
import Subject from './models/Subject'
import Concept from './models/Concept'
import Quiz from './models/Quiz'
import QuizQuestion from './models/QuizQuestion'
import QuizAttempt from './models/QuizAttempt'
import {
  transformSubject,
  transformConcept,
  transformQuiz,
  transformQuestion,
  transformQuizAttempt,
} from './transforms'
import { getCache, setCache } from './cache'

// Valid MongoDB ObjectId (24 hex chars) used as the fake user
export const FAKE_USER_ID = '000000000000000000000001'

// ─── Subjects ────────────────────────────────────────────

export async function getSubjects() {
  await connectToDatabase()
  const docs = await Subject.find({ user: FAKE_USER_ID })
    .sort({ createdAt: -1 })
    .lean()
  return docs.map(transformSubject).filter(Boolean)
}

export async function getSubjectsWithConcepts() {
  await connectToDatabase()
  const [subjects, concepts] = await Promise.all([
    Subject.find({ user: FAKE_USER_ID }).sort({ createdAt: -1 }).lean(),
    Concept.find({ user: FAKE_USER_ID }).lean(),
  ])

  return subjects.map((s) => {
    const subjectConcepts = concepts.filter(
      (c) => c.subject?.toString() === s._id?.toString()
    )
    return {
      ...transformSubject(s)!,
      concepts: subjectConcepts.map(transformConcept).filter(Boolean),
    }
  })
}

export async function getSubjectById(id: string) {
  await connectToDatabase()
  const subject = await Subject.findOne({ _id: id, user: FAKE_USER_ID }).lean()
  if (!subject) return null

  const concepts = await Concept.find({
    subject: id,
    user: FAKE_USER_ID,
  }).lean()

  return {
    ...transformSubject(subject)!,
    concepts: concepts.map(transformConcept).filter(Boolean),
  }
}

export async function getSubjectsSorted() {
  await connectToDatabase()
  const docs = await Subject.find({ user: FAKE_USER_ID })
    .sort({ name: 1 })
    .lean()
  return docs.map(transformSubject).filter(Boolean)
}

// ─── Concepts ────────────────────────────────────────────

export async function getConcepts() {
  await connectToDatabase()
  const docs = await Concept.find({ user: FAKE_USER_ID }).lean()
  return docs.map(transformConcept).filter(Boolean)
}

// ─── Quizzes ─────────────────────────────────────────────

export async function getQuizzes() {
  await connectToDatabase()
  const docs = await Quiz.find({ user: FAKE_USER_ID }).lean()
  return docs.map(transformQuiz).filter(Boolean)
}

export async function getQuizzesWithDetails() {
  await connectToDatabase()
  const [quizDocs, subjectDocs, questionDocs] = await Promise.all([
    Quiz.find({ user: FAKE_USER_ID }).sort({ createdAt: -1 }).lean(),
    Subject.find({ user: FAKE_USER_ID }).lean(),
    QuizQuestion.find().lean(),
  ])

  const subjectMap = new Map(
    subjectDocs.map((s) => [s._id?.toString(), transformSubject(s)])
  )

  return quizDocs.map((q) => {
    const quiz = transformQuiz(q)!
    const questions = questionDocs
      .filter((qn) => qn.quiz?.toString() === q._id?.toString())
      .map(transformQuestion)
      .filter(Boolean)
    const subject = quiz.subject_id ? subjectMap.get(quiz.subject_id) || null : null

    return { ...quiz, questions, subject }
  })
}

export async function getQuizById(id: string) {
  await connectToDatabase()
  const quiz = await Quiz.findOne({ _id: id, user: FAKE_USER_ID }).lean()
  if (!quiz) return null

  const [questions, subject] = await Promise.all([
    QuizQuestion.find({ quiz: id }).lean(),
    quiz.subject ? Subject.findById(quiz.subject).lean() : null,
  ])

  return {
    ...transformQuiz(quiz)!,
    questions: questions.map(transformQuestion).filter(Boolean),
    subject: subject ? transformSubject(subject) : null,
  }
}

// ─── Quiz Attempts ───────────────────────────────────────

export async function getQuizAttempts() {
  await connectToDatabase()
  const docs = await QuizAttempt.find({ user: FAKE_USER_ID })
    .sort({ completedAt: -1 })
    .lean()
  return docs.map(transformQuizAttempt).filter(Boolean)
}

// ─── Dashboard Aggregation ───────────────────────────────

export async function getDashboardData() {
  const CACHE_KEY = `dashboard:${FAKE_USER_ID}`;
  const cached = getCache<any>(CACHE_KEY);
  if (cached) return cached;

  await connectToDatabase()
  const [subjects, concepts, quizzes, attempts] = await Promise.all([
    getSubjects(),
    getConcepts(),
    getQuizzes(),
    getQuizAttempts(),
  ])
  
  const result = { subjects, concepts, quizzes, attempts }
  setCache(CACHE_KEY, result, 10) // 10 seconds TTL
  return result
}

// ─── Analytics Aggregation ───────────────────────────────

export async function getAnalyticsData() {
  const CACHE_KEY = `analytics:${FAKE_USER_ID}`;
  const cached = getCache<any>(CACHE_KEY);
  if (cached) return cached;

  await connectToDatabase()
  const [subjectsWithConcepts, concepts, attempts, quizzes] = await Promise.all([
    getSubjectsWithConcepts(),
    getConcepts(),
    getQuizAttempts(),
    getQuizzes(),
  ])
  
  const result = {
    subjects: subjectsWithConcepts,
    concepts,
    attempts,
    quizzes,
  }
  setCache(CACHE_KEY, result, 15) // 15 seconds TTL
  return result
}
