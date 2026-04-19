import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import Subject from '@/lib/models/Subject'
import { transformSubject } from '@/lib/transforms'

// Auth bypassed — hardcoded fake user ObjectId
const FAKE_USER_ID = '000000000000000000000001'

// GET /api/subjects — list all subjects for the current user
export async function GET() {
  try {
    await connectToDatabase()
    const docs = await Subject.find({ user: FAKE_USER_ID })
      .sort({ createdAt: -1 })
      .lean()
    const subjects = docs.map(transformSubject).filter(Boolean)
    return NextResponse.json(subjects)
  } catch (error) {
    console.error('GET /api/subjects error:', error)
    return NextResponse.json({ error: 'Failed to fetch subjects' }, { status: 500 })
  }
}

// POST /api/subjects — create a new subject
export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()
    const body = await request.json()
    const { name, description, color } = body

    if (!name?.trim()) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }

    const doc = await Subject.create({
      user: FAKE_USER_ID,
      name: name.trim(),
      description: description || undefined,
      color: color || '#3b82f6',
    })

    return NextResponse.json(transformSubject(doc), { status: 201 })
  } catch (error) {
    console.error('POST /api/subjects error:', error)
    return NextResponse.json({ error: 'Failed to create subject' }, { status: 500 })
  }
}
