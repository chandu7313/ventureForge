import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getUser } from '@/lib/auth'
import { generateFullReport } from '@/lib/ai/orchestrator'

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUser(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const { id } = params
    
    const report = await db.report.findUnique({
      where: { id, userId: user.id },
      include: { idea: true }
    })

    if (!report) {
      return NextResponse.json({ message: 'Report not found' }, { status: 404 })
    }

    // Call the orchestrator
    // Since Vercel has timeout limits, in a production app you'd run this asynchronously,
    // but Next.js Node runtime can handle long requests locally.
    
    const result = await generateFullReport(report)
    
    return NextResponse.json({ success: true, result })
  } catch (error) {
    console.error('Error generating report:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
