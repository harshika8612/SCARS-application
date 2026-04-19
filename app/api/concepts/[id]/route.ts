import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import Concept from '@/lib/models/Concept'
import { transformConcept } from '@/lib/transforms'

// Auth bypassed
const FAKE_USER_ID = '000000000000000000000001'

type RouteContext = { params: Promise<{ id: string }> }

// GET /api/concepts/[id] — get a single concept
export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    await connectToDatabase()
    const doc = await Concept.findOne({ _id: id, user: FAKE_USER_ID }).lean()
    if (!doc) {
      return NextResponse.json({ error: 'Concept not found' }, { status: 404 })
    }
    return NextResponse.json(transformConcept(doc))
  } catch (error) {
    console.error('GET /api/concepts/[id] error:', error)
    return NextResponse.json({ error: 'Failed to fetch concept' }, { status: 500 })
  }
}

// PUT /api/concepts/[id] — update a concept (status, name, etc.)
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    await connectToDatabase()
    const body = await request.json()
    const { name, description, status, notes, resources } = body

    const update: Record<string, any> = { updatedAt: new Date() }
    if (name !== undefined) update.name = name.trim()
    if (description !== undefined) update.description = description
    if (status !== undefined) update.status = status
    if (notes !== undefined) update.notes = notes
    if (resources !== undefined) update.resources = resources

    const doc = await Concept.findOneAndUpdate(
      { _id: id, user: FAKE_USER_ID },
      update,
      { new: true }
    ).lean()

    if (!doc) {
      return NextResponse.json({ error: 'Concept not found' }, { status: 404 })
    }
    return NextResponse.json(transformConcept(doc))
  } catch (error) {
    console.error('PUT /api/concepts/[id] error:', error)
    return NextResponse.json({ error: 'Failed to update concept' }, { status: 500 })
  }
}

// DELETE /api/concepts/[id] — delete a concept
export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    await connectToDatabase()
    const result = await Concept.deleteOne({ _id: id, user: FAKE_USER_ID })

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Concept not found' }, { status: 404 })
    }
    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error('DELETE /api/concepts/[id] error:', error)
    return NextResponse.json({ error: 'Failed to delete concept' }, { status: 500 })
  }
}
