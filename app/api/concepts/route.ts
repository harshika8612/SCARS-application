import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import Concept from '@/lib/models/Concept'
import { transformConcept } from '@/lib/transforms'

// Auth bypassed
const FAKE_USER_ID = '000000000000000000000001'

// GET /api/concepts — list all concepts for the current user
// Optional query param: ?subject=<subjectId> to filter by subject
export async function GET(request: NextRequest) {
  try {
    await connectToDatabase()
    const { searchParams } = new URL(request.url)
    const subjectId = searchParams.get('subject')

    const filter: Record<string, string> = { user: FAKE_USER_ID }
    if (subjectId) {
      filter.subject = subjectId
    }

    const docs = await Concept.find(filter).sort({ createdAt: -1 }).lean()
    const concepts = docs.map(transformConcept).filter(Boolean)
    return NextResponse.json(concepts)
  } catch (error) {
    console.error('GET /api/concepts error:', error)
    return NextResponse.json({ error: 'Failed to fetch concepts' }, { status: 500 })
  }
}

// POST /api/concepts — create a new concept
export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()
    const body = await request.json()
    const { subject, name, description, status, notes, resources } = body

    if (!name?.trim()) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }
    if (!subject) {
      return NextResponse.json({ error: 'Subject is required' }, { status: 400 })
    }

    const doc = await Concept.create({
      user: FAKE_USER_ID,
      subject,
      name: name.trim(),
      description: description || undefined,
      status: status || 'not_started',
      notes: notes || undefined,
      resources: resources || undefined,
    })

    return NextResponse.json(transformConcept(doc), { status: 201 })
  } catch (error) {
    console.error('POST /api/concepts error:', error)
    return NextResponse.json({ error: 'Failed to create concept' }, { status: 500 })
  }
}
