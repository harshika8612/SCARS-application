import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import QuizAttempt from '@/lib/models/QuizAttempt'
import { transformQuizAttempt } from '@/lib/transforms'

// Auth bypassed
const FAKE_USER_ID = '000000000000000000000001'

// GET /api/quiz-attempts — list all attempts for the current user
export async function GET() {
  try {
    await connectToDatabase()
    const docs = await QuizAttempt.find({ user: FAKE_USER_ID })
      .sort({ completedAt: -1 })
      .lean()
    const attempts = docs.map(transformQuizAttempt).filter(Boolean)
    return NextResponse.json(attempts)
  } catch (error) {
    console.error('GET /api/quiz-attempts error:', error)
    return NextResponse.json({ error: 'Failed to fetch attempts' }, { status: 500 })
  }
}

// POST /api/quiz-attempts — record a quiz attempt
export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()
    const body = await request.json()
    const { quiz_id, score, total_questions, answers } = body

    if (!quiz_id) {
      return NextResponse.json({ error: 'Quiz ID is required' }, { status: 400 })
    }
    if (score === undefined || total_questions === undefined) {
      return NextResponse.json({ error: 'Score and total_questions are required' }, { status: 400 })
    }

    const doc = await QuizAttempt.create({
      user: FAKE_USER_ID,
      quiz: quiz_id,
      score,
      total_questions,
      answers: answers || {},
    })

    return NextResponse.json(transformQuizAttempt(doc), { status: 201 })
  } catch (error) {
    console.error('POST /api/quiz-attempts error:', error)
    return NextResponse.json({ error: 'Failed to record attempt' }, { status: 500 })
  }
}
