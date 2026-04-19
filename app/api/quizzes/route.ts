import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import Quiz from '@/lib/models/Quiz'
import { transformQuiz } from '@/lib/transforms'

// Auth bypassed
const FAKE_USER_ID = '000000000000000000000001'

// GET /api/quizzes — list all quizzes for the current user
export async function GET() {
  try {
    await connectToDatabase()
    const docs = await Quiz.find({ user: FAKE_USER_ID })
      .sort({ createdAt: -1 })
      .lean()
    const quizzes = docs.map(transformQuiz).filter(Boolean)
    return NextResponse.json(quizzes)
  } catch (error) {
    console.error('GET /api/quizzes error:', error)
    return NextResponse.json({ error: 'Failed to fetch quizzes' }, { status: 500 })
  }
}

// POST /api/quizzes — create a new quiz
export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()
    const body = await request.json()
    const { subject, title, description } = body

    if (!title?.trim()) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    const doc = await Quiz.create({
      user: FAKE_USER_ID,
      subject: subject || undefined,
      title: title.trim(),
      description: description || undefined,
    })

    return NextResponse.json(transformQuiz(doc), { status: 201 })
  } catch (error) {
    console.error('POST /api/quizzes error:', error)
    return NextResponse.json({ error: 'Failed to create quiz' }, { status: 500 })
  }
}
