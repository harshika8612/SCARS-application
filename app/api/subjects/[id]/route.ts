import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import Subject from '@/lib/models/Subject'
import Concept from '@/lib/models/Concept'
import { transformSubject } from '@/lib/transforms'

// Auth bypassed
const FAKE_USER_ID = '000000000000000000000001'

type RouteContext = { params: Promise<{ id: string }> }

// GET /api/subjects/[id] — get a single subject
export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    await connectToDatabase()
    const doc = await Subject.findOne({ _id: id, user: FAKE_USER_ID }).lean()
    if (!doc) {
      return NextResponse.json({ error: 'Subject not found' }, { status: 404 })
    }
    return NextResponse.json(transformSubject(doc))
  } catch (error) {
    console.error('GET /api/subjects/[id] error:', error)
    return NextResponse.json({ error: 'Failed to fetch subject' }, { status: 500 })
  }
}

// PUT /api/subjects/[id] — update a subject
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    await connectToDatabase()
    const body = await request.json()
    const { name, description, color } = body

    const doc = await Subject.findOneAndUpdate(
      { _id: id, user: FAKE_USER_ID },
      {
        ...(name !== undefined && { name: name.trim() }),
        ...(description !== undefined && { description }),
        ...(color !== undefined && { color }),
        updatedAt: new Date(),
      },
      { new: true }
    ).lean()

    if (!doc) {
      return NextResponse.json({ error: 'Subject not found' }, { status: 404 })
    }
    return NextResponse.json(transformSubject(doc))
  } catch (error) {
    console.error('PUT /api/subjects/[id] error:', error)
    return NextResponse.json({ error: 'Failed to update subject' }, { status: 500 })
  }
}

// DELETE /api/subjects/[id] — delete a subject and its concepts
export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    await connectToDatabase()

    // Delete associated concepts first
    await Concept.deleteMany({ subject: id, user: FAKE_USER_ID })
    // Delete the subject
    const result = await Subject.deleteOne({ _id: id, user: FAKE_USER_ID })

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Subject not found' }, { status: 404 })
    }
    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error('DELETE /api/subjects/[id] error:', error)
    return NextResponse.json({ error: 'Failed to delete subject' }, { status: 500 })
  }
}
