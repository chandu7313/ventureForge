import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getUser } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const user = await getUser(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { ideaId } = body

    if (!ideaId) {
      return NextResponse.json({ message: 'Missing ideaId' }, { status: 400 })
    }

    // Verify idea exists and belongs to user
    const idea = await db.idea.findUnique({
      where: { id: ideaId, userId: user.id }
    })

    if (!idea) {
      return NextResponse.json({ message: 'Idea not found' }, { status: 404 })
    }

    const report = await db.report.create({
      data: {
        userId: user.id,
        ideaId: idea.id,
        status: 'PENDING',
        reportType: 'BUSINESS_DNA',
      }
    })

    // Trigger AI generation asynchronously
    // Using a non-blocking fetch to a background API route or internal method
    const authHeaders: any = {}
    const authHeader = request.headers.get('Authorization')
    if (authHeader) authHeaders['Authorization'] = authHeader
    
    const cookieHeader = request.headers.get('cookie')
    if (cookieHeader) authHeaders['cookie'] = cookieHeader

    fetch(new URL(`/api/v1/reports/${report.id}/generate`, request.url).toString(), {
      method: 'POST',
      headers: authHeaders
    }).catch(e => console.error("Background generation fetch failed:", e))

    return NextResponse.json({ reportId: report.id })
  } catch (error) {
    console.error('Error queueing report generation:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
