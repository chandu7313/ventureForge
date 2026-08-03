import { NextResponse } from 'next/server'
import { db } from '../../../../lib/db'
import { getUser } from '../../../../lib/auth'

export async function GET(request: Request) {
  try {
    const user = await getUser(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const skip = (page - 1) * limit

    const [items, total] = await Promise.all([
      db.report.findMany({
        where: { userId: user.id, deletedAt: null },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: { idea: true }
      }),
      db.report.count({
        where: { userId: user.id, deletedAt: null },
      }),
    ])

    return NextResponse.json({
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching reports:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getUser(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    let ideaId = body.ideaId
    if (!ideaId) {
      const idea = await db.idea.create({
        data: {
          userId: user.id,
          name: body.ideaTitle || body.name || 'New Idea',
          problem: body.ideaDescription || body.problem || 'Not specified',
          targetUsers: body.targetAudience || body.targetUsers || 'General',
          industry: body.industry || 'OTHER',
          budget: body.budget || '< ₹5L',
        }
      })
      ideaId = idea.id
    }

    const report = await db.report.create({
      data: {
        userId: user.id,
        ideaId,
        status: 'PENDING',
        reportType: 'BUSINESS_DNA',
      }
    })

    const authHeaders: any = {}
    const authHeader = request.headers.get('Authorization')
    if (authHeader) authHeaders['Authorization'] = authHeader
    const cookieHeader = request.headers.get('cookie')
    if (cookieHeader) authHeaders['cookie'] = cookieHeader

    fetch(new URL(`/api/v1/reports/${report.id}/generate`, request.url).toString(), {
      method: 'POST',
      headers: authHeaders
    }).catch(e => console.error("Background generation fetch failed:", e))

    return NextResponse.json(report)
  } catch (error) {
    console.error('Error creating report:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
