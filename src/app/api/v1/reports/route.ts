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
    // Simplified creation; actual AI generation triggers asynchronously or via a separate route depending on UI flow
    const report = await db.report.create({
      data: {
        userId: user.id,
        ideaTitle: body.ideaTitle || 'New Report',
        ideaDescription: body.ideaDescription || '',
        status: 'pending',
        targetAudience: body.targetAudience,
        competitors: body.competitors,
        budget: body.budget,
        timeline: body.timeline,
        monetization: body.monetization,
        additionalInfo: body.additionalInfo,
      }
    })
    
    // Normally you'd trigger the background task here
    // In our monolith, we might call generateReport directly but without blocking, 
    // or just return and let a separate route handle it. We will handle generation in a separate route or a non-blocking fetch here.
    fetch(new URL(`/api/v1/reports/${report.id}/generate`, request.url).toString(), {
      method: 'POST',
      headers: {
        'Authorization': request.headers.get('Authorization') || ''
      }
    }).catch(e => console.error("Background generation fetch failed:", e))

    return NextResponse.json(report)
  } catch (error) {
    console.error('Error creating report:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
