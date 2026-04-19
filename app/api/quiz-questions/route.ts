import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import QuizQuestion from '@/lib/models/QuizQuestion'
import { transformQuestion } from '@/lib/transforms'

// GET /api/quiz-questions?quiz=<quizId> — get questions for a quiz
export async function GET(request: NextRequest) {
  try {
    await connectToDatabase()
    const { searchParams } = new URL(request.url)
    const quizId = searchParams.get('quiz')

    if (!quizId) {
      return NextResponse.json({ error: 'quiz query param is required' }, { status: 400 })
    }

    const docs = await QuizQuestion.find({ quiz: quizId }).lean()
    const questions = docs.map(transformQuestion).filter(Boolean)
    return NextResponse.json(questions)
  } catch (error) {
    console.error('GET /api/quiz-questions error:', error)
    return NextResponse.json({ error: 'Failed to fetch questions' }, { status: 500 })
  }
}

// POST /api/quiz-questions — create a new question
export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()
    const body = await request.json()
    const { quiz, concept, question_text, options, correct_answer, explanation } = body

    if (!quiz) {
      return NextResponse.json({ error: 'Quiz ID is required' }, { status: 400 })
    }
    if (!question_text?.trim()) {
      return NextResponse.json({ error: 'Question text is required' }, { status: 400 })
    }
    if (!options || !Array.isArray(options) || options.length < 2) {
      return NextResponse.json({ error: 'At least 2 options are required' }, { status: 400 })
    }

    const doc = await QuizQuestion.create({
      quiz,
      concept: concept || undefined,
      question_text: question_text.trim(),
      options,
      correct_answer: correct_answer ?? 0,
      explanation: explanation || undefined,
    })

    return NextResponse.json(transformQuestion(doc), { status: 201 })
  } catch (error) {
    console.error('POST /api/quiz-questions error:', error)
    return NextResponse.json({ error: 'Failed to create question' }, { status: 500 })
  }
}
