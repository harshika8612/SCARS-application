import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import Quiz from '@/lib/models/Quiz'
import QuizQuestion from '@/lib/models/QuizQuestion'
import { transformQuiz, transformQuestion } from '@/lib/transforms'

// Auth bypassed
const FAKE_USER_ID = '000000000000000000000001'

type RouteContext = { params: Promise<{ id: string }> }

// GET /api/quizzes/[id] — get a single quiz with its questions
export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    await connectToDatabase()
    const quiz = await Quiz.findOne({ _id: id, user: FAKE_USER_ID }).lean()
    if (!quiz) {
      return NextResponse.json({ error: 'Quiz not found' }, { status: 404 })
    }

    const questions = await QuizQuestion.find({ quiz: id }).lean()

    return NextResponse.json({
      ...transformQuiz(quiz),
      questions: questions.map(transformQuestion).filter(Boolean),
    })
  } catch (error) {
    console.error('GET /api/quizzes/[id] error:', error)
    return NextResponse.json({ error: 'Failed to fetch quiz' }, { status: 500 })
  }
}

// PUT /api/quizzes/[id] — update a quiz
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    await connectToDatabase()
    const body = await request.json()
    const { subject, title, description } = body

    const update: Record<string, any> = {}
    if (subject !== undefined) update.subject = subject || null
    if (title !== undefined) update.title = title.trim()
    if (description !== undefined) update.description = description

    const doc = await Quiz.findOneAndUpdate(
      { _id: id, user: FAKE_USER_ID },
      update,
      { new: true }
    ).lean()

    if (!doc) {
      return NextResponse.json({ error: 'Quiz not found' }, { status: 404 })
    }
    return NextResponse.json(transformQuiz(doc))
  } catch (error) {
    console.error('PUT /api/quizzes/[id] error:', error)
    return NextResponse.json({ error: 'Failed to update quiz' }, { status: 500 })
  }
}

// DELETE /api/quizzes/[id] — delete a quiz and its questions
export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    await connectToDatabase()

    // Delete associated questions first
    await QuizQuestion.deleteMany({ quiz: id })
    // Delete the quiz
    const result = await Quiz.deleteOne({ _id: id, user: FAKE_USER_ID })

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Quiz not found' }, { status: 404 })
    }
    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error('DELETE /api/quizzes/[id] error:', error)
    return NextResponse.json({ error: 'Failed to delete quiz' }, { status: 500 })
  }
}
