// Utility functions to transform MongoDB documents to match frontend TypeScript types.
// MongoDB uses _id (ObjectId), user/subject/quiz (ObjectId refs), and camelCase dates.
// Frontend types use id (string), user_id/subject_id/quiz_id (string), and snake_case dates.

type MongoDoc = Record<string, any>

function toStr(val: any): string | null {
  if (!val) return null
  return typeof val === 'object' && val.toString ? val.toString() : String(val)
}

function toDateStr(val: any): string {
  if (!val) return new Date().toISOString()
  if (val instanceof Date) return val.toISOString()
  if (typeof val === 'string') return val
  return new Date().toISOString()
}

function toPlain(doc: any): MongoDoc {
  if (!doc) return {}
  if (typeof doc.toObject === 'function') return doc.toObject()
  if (typeof doc.toJSON === 'function') return doc.toJSON()
  return { ...doc }
}

export function transformSubject(doc: any) {
  if (!doc) return null
  const o = toPlain(doc)
  return {
    id: toStr(o._id) || toStr(o.id) || '',
    user_id: toStr(o.user) || toStr(o.user_id) || '',
    name: o.name || '',
    description: o.description || null,
    color: o.color || '#3b82f6',
    created_at: toDateStr(o.createdAt || o.created_at),
    updated_at: toDateStr(o.updatedAt || o.updated_at),
  }
}

export function transformConcept(doc: any) {
  if (!doc) return null
  const o = toPlain(doc)
  return {
    id: toStr(o._id) || toStr(o.id) || '',
    subject_id: toStr(o.subject) || toStr(o.subject_id) || '',
    user_id: toStr(o.user) || toStr(o.user_id) || '',
    name: o.name || '',
    description: o.description || null,
    status: o.status || 'not_started',
    notes: o.notes || null,
    resources: o.resources || null,
    created_at: toDateStr(o.createdAt || o.created_at),
    updated_at: toDateStr(o.updatedAt || o.updated_at),
  }
}

export function transformQuiz(doc: any) {
  if (!doc) return null
  const o = toPlain(doc)
  return {
    id: toStr(o._id) || toStr(o.id) || '',
    user_id: toStr(o.user) || toStr(o.user_id) || '',
    subject_id: toStr(o.subject) || toStr(o.subject_id) || null,
    title: o.title || '',
    description: o.description || null,
    created_at: toDateStr(o.createdAt || o.created_at),
  }
}

export function transformQuestion(doc: any) {
  if (!doc) return null
  const o = toPlain(doc)
  return {
    id: toStr(o._id) || toStr(o.id) || '',
    quiz_id: toStr(o.quiz) || toStr(o.quiz_id) || '',
    concept_id: toStr(o.concept) || toStr(o.concept_id) || null,
    question_text: o.question_text || '',
    options: o.options || [],
    correct_answer: o.correct_answer ?? 0,
    explanation: o.explanation || null,
    created_at: toDateStr(o.createdAt || o.created_at),
  }
}

export function transformQuizAttempt(doc: any) {
  if (!doc) return null
  const o = toPlain(doc)
  return {
    id: toStr(o._id) || toStr(o.id) || '',
    user_id: toStr(o.user) || toStr(o.user_id) || '',
    quiz_id: toStr(o.quiz) || toStr(o.quiz_id) || '',
    score: o.score ?? 0,
    total_questions: o.total_questions ?? 0,
    answers: o.answers || {},
    completed_at: toDateStr(o.completedAt || o.completed_at),
  }
}
