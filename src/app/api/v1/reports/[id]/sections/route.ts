import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getUser } from '@/lib/auth'

export async function GET(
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
      where: { id, userId: user.id }
    })

    if (!report) {
      return NextResponse.json({ message: 'Report not found' }, { status: 404 })
    }

    const sectionsObj: Record<string, any> = {};
    if (report.overallScore) sectionsObj['executive_summary'] = { 
      score: report.overallScore, 
      verdict: report.verdict 
    };
    if (report.overallScore) sectionsObj['business_score'] = { 
      score: report.overallScore,
      overallScore: report.overallScore,
      marketScore: report.marketScore,
      revenueScore: report.revenueScore,
      moatScore: report.moatScore,
      riskScore: report.riskScore,
      investorScore: report.investorScore,
      ideaScore: report.ideaScore || report.overallScore
    };
    if (report.marketData) sectionsObj['market_analysis'] = report.marketData;
    if (report.competitorData) sectionsObj['competitors'] = report.competitorData;
    if (report.riskData) sectionsObj['risk_analysis'] = report.riskData;
    if (report.financialData) sectionsObj['financial'] = report.financialData;
    if (report.teamData) sectionsObj['team_structure'] = report.teamData;
    if (report.gtmData) sectionsObj['gtm'] = report.gtmData;
    if (report.businessFormationData) sectionsObj['formation'] = report.businessFormationData;
    if (report.complianceData) sectionsObj['compliance'] = report.complianceData;
    if (report.infrastructureData) sectionsObj['infrastructure'] = report.infrastructureData;
    if (report.technologyData) sectionsObj['technology_stack'] = report.technologyData;
    if (report.sopData) sectionsObj['operations'] = report.sopData;
    if (report.fundingData) sectionsObj['funding'] = report.fundingData;
    if (report.pitchDeckData) sectionsObj['vc_synthesis'] = report.pitchDeckData;
    if (report.launchChecklistData) sectionsObj['launch_checklist'] = report.launchChecklistData;

    const completedCount = Object.keys(sectionsObj).length;
    const totalCount = 16;

    return NextResponse.json({
      sections: sectionsObj,
      failedSections: [],
      status: report.status === 'DONE' ? 'DONE' : report.status === 'FAILED' ? 'FAILED' : 'PROCESSING',
      completedCount,
      totalCount
    })
  } catch (error) {
    console.error('Error fetching report sections:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
