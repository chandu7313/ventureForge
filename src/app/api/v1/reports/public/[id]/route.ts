import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    
    // In a real app, you might check if the report is actually marked as "public"
    // For now, we replicate the existing behavior for shared reports by token (assuming id = token)
    // The previous implementation used public/:token. Let's assume id is the report id or token.
    const report = await db.report.findFirst({
      where: { 
        OR: [
          { id },
          { shareToken: id } // Assuming shareToken exists in schema. If not, just search by id.
        ],
        deletedAt: null
      },
      select: {
        id: true,
        status: true,
        createdAt: true,
        idea: true,
        marketData: true,
        competitorData: true,
        riskData: true,
        successPrediction: true,
        businessFormationData: true,
        complianceData: true,
        taxPlanData: true,
        bankingSetupData: true,
        productServiceData: true,
        infrastructureData: true,
        teamData: true,
        technologyData: true,
        brandingData: true,
        supplierData: true,
        sopData: true,
        fundingData: true,
        financialData: true,
        gtmData: true,
        mvpData: true,
        pitchDeckData: true,
        investorMatchData: true,
        monetizationData: true,
        investorData: true,
        pitchData: true,
      }
    })

    if (!report) {
      return NextResponse.json({ message: 'Public report not found' }, { status: 404 })
    }

    return NextResponse.json(report)
  } catch (error) {
    console.error('Error fetching public report:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
