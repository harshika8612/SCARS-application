export type ConceptStatus = 'not_started' | 'learning' | 'understood' | 'mastered'

export interface Profile {
  id: string
  full_name: string | null
  created_at: string
  updated_at: string
}

export interface Subject {
  id: string
  user_id: string
  name: string
  description: string | null
  color: string
  created_at: string
  updated_at: string
}

export interface Concept {
  id: string
  subject_id: string
  user_id: string
  name: string
  description: string | null
  status: ConceptStatus
  notes: string | null
  resources: string[] | null
  created_at: string
  updated_at: string
}

export interface Quiz {
  id: string
  user_id: string
  subject_id: string | null
  title: string
  description: string | null
  created_at: string
}

export interface Question {
  id: string
  quiz_id: string
  concept_id: string | null
  question_text: string
  options: string[]
  correct_answer: number
  explanation: string | null
  created_at: string
}

export interface QuizAttempt {
  id: string
  user_id: string
  quiz_id: string
  score: number
  total_questions: number
  answers: Record<string, number>
  completed_at: string
}

export interface SubjectWithConcepts extends Subject {
  concepts: Concept[]
}

export interface QuizWithQuestions extends Quiz {
  questions: Question[]
  subject?: Subject
}

export const STATUS_CONFIG: Record<ConceptStatus, { label: string; color: string; bgColor: string }> = {
  not_started: { label: 'Not Started', color: 'text-muted-foreground', bgColor: 'bg-muted' },
  learning: { label: 'Learning', color: 'text-amber-600', bgColor: 'bg-amber-100' },
  understood: { label: 'Understood', color: 'text-blue-600', bgColor: 'bg-blue-100' },
  mastered: { label: 'Mastered', color: 'text-emerald-600', bgColor: 'bg-emerald-100' },
}
