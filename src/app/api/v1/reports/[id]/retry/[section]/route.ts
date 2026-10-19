import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getUser } from '@/lib/auth'
import { generateFullReport } from '@/lib/ai/orchestrator'

export async function POST(
  request: Request,
  { params }: { params: { id: string, section: string } }
) {
  try {
    const user = await getUser(request)
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const { id, section } = params
    
    const report = await db.report.findUnique({
      where: { id, userId: user.id },
      include: { idea: true }
    })

    if (!report) {
      return NextResponse.json({ message: 'Report not found' }, { status: 404 })
    }

    // Currently we regenerate the full report. 
    // In the future this can be optimized to only regenerate the specific section.
    const result = await generateFullReport(report)
    
    return NextResponse.json({ success: true, result })
  } catch (error) {
    console.error(`Error retrying section ${params.section}:`, error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
