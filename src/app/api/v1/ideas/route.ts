import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getUser } from '@/lib/auth'
import { Industry } from '@prisma/client'

export async function POST(request: Request) {
  try {
    const user = await getUser(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    // Map UI industry string to Prisma Industry enum
    const industryKey = body.industry.toUpperCase().replace(/[\s-]/g, '_') as Industry

    const idea = await db.idea.create({
      data: {
        userId: user.id,
        name: body.name || 'New Idea',
        problem: body.description || '',
        targetUsers: body.targetAudience || '',
        industry: industryKey || 'OTHER',
        geography: 'PAN_INDIA', // Simplification for MVP
        stage: body.stage || 'idea',
        teamSize: body.teamSize || 1,
        budget: body.budget || '< ₹5L',
        primarySkill: body.primarySkill,
        state: body.state,
        businessType: body.businessType,
      }
    })

    return NextResponse.json(idea)
  } catch (error) {
    console.error('Error creating idea:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
