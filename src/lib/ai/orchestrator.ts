import { db } from '../db'
import { generateWithOllama } from './ollama'
import { executePrompt } from './cloud'

export async function generateFullReport(report: any) {
  // Update status
  await db.report.update({
    where: { id: report.id },
    data: { status: 'PROCESSING' }
  })

  try {
    const hasCloud = !!(process.env.GEMINI_API_KEY || process.env.GROQ_API_KEY || process.env.DEEPSEEK_API_KEY);
    let result: any = {};

    if (hasCloud) {
       const baseContext = `Business Details:\nTitle: ${report.idea?.name}\nDescription: ${report.idea?.problem}\nAudience: ${report.idea?.targetUsers}\nIndustry: ${report.idea?.industry}\nBudget: ${report.idea?.budget}\nStage: ${report.idea?.stage}\nTeam Size: ${report.idea?.teamSize}`;
       
       const groqPrompt = `You are an expert business analyst. Analyze this business idea and return ONLY a JSON object.
${baseContext}
Return exactly this JSON structure:
{
  "scores": { "overall": 85, "market": 80, "revenue": 90, "competition": 75, "risk": 82, "investor": 88 },
  "verdict": "FUND",
  "summary": "Detailed executive summary of the business.",
  "market": {
    "tam": { "inrCr": 5000, "usdM": 600, "cagr": 18 },
    "sam": { "inrCr": 500, "usdM": 60 },
    "som": { "inrCr": 50, "usdM": 6 },
    "analysis": "Detailed market analysis text...",
    "icp": "Description of the ideal customer profile...",
    "tailwinds": ["Trend 1", "Trend 2"]
  },
  "competitors": {
    "competitors": [
      { "name": "Competitor 1", "type": "Direct", "hq": "Delhi", "fundingStage": "Series A", "totalFunding": "$5M", "pricing": "$20/mo", "weakness": "Outdated UI" }
    ]
  },
  "funding": [
    { "option": "Seed Funding", "suitability": "High", "details": "Best for early product development", "amount": "Rs 1 Crore" }
  ],
  "pitchDeck": [
    { "title": "Problem", "content": "Clear description of the problem", "dataPoints": ["10M+ users affected", "High cost"] }
  ]
}`;

       const dsPrompt = `You are an expert business analyst. Analyze this business idea and return ONLY a JSON object.
${baseContext}
Return exactly this JSON structure:
{
  "financial": {
    "startupCapital": { "totalSetupCost": "Rs 25 Lakhs" },
    "workingCapital": { "monthlyBurnRate": "Rs 2 Lakhs" },
    "breakEvenAnalysis": { "timelineMonths": 12 },
    "revenueProjections": {
      "conservative": { "year1": "Rs 10 Lakhs", "year2": "Rs 25 Lakhs", "year3": "Rs 80 Lakhs" },
      "realistic": { "year1": "Rs 18 Lakhs", "year2": "Rs 45 Lakhs", "year3": "Rs 1.2 Crore" },
      "optimistic": { "year1": "Rs 30 Lakhs", "year2": "Rs 80 Lakhs", "year3": "Rs 2.5 Crore" }
    },
    "unitEconomics": { "cac": "Rs 500", "ltv": "Rs 5000", "ltvCacRatio": "10:1" }
  },
  "risks": [ { "name": "Market Risk", "level": "Medium", "mitigation": "Action" } ],
  "operations": {
    "sops": [
      { "category": "General", "title": "Daily Operations", "objective": "Ensure smooth functioning", "steps": [ { "stepNumber": 1, "action": "Task description", "responsible": "Role" } ] }
    ]
  },
  "technology": {
    "forTechBusiness": { "frontend": ["React", "Tailwind"], "backend": ["Node.js"], "infrastructure": ["AWS"] },
    "forNonTechBusiness": { "websitePlatform": "Shopify", "tools": ["Mailchimp"] }
  },
  "infrastructure": {
    "officeRequirements": { "type": "Hybrid/Remote", "locationStrategy": "Remote-first" },
    "equipmentList": [ { "item": "Laptops", "estimatedCost": "Rs 2 Lakhs" } ]
  }
}`;

       const geminiPrompt = `You are an expert business analyst. Analyze this business idea and return ONLY a JSON object.
${baseContext}
Return exactly this JSON structure:
{
  "legal": {
    "recommendedStructure": "Private Limited Company",
    "structures": [
      { "type": "Private Limited", "isRecommended": true, "reasoning": "Best for raising funds", "pros": ["Limited liability", "Easy to raise funds"], "cons": ["High compliance"], "registrationCost": "Rs 15,000", "taxImplications": "25% Corporate Tax", "complianceBurden": "High" }
    ]
  },
  "compliance": {
    "registrations": [
      { "name": "GST Registration", "priority": "High", "isMandatory": true, "authority": "CBIC", "estimatedCost": "Free", "processingTime": "3-7 Days", "portalLink": "https://gst.gov.in" }
    ],
    "taxStructure": {
      "incomeTax": { "rate": "25%" },
      "gst": { "applicableRate": "18%", "threshold": "Rs 20 Lakhs" }
    }
  },
  "team": {
    "orgStructure": { "foundingTeam": [ { "role": "CEO", "keyResponsibilities": "Vision, Sales, Fundraising" } ] },
    "hiringRoadmap": [ { "timeline": "Month 1-3", "roles": ["CTO", "Marketing Lead"] } ]
  },
  "gtm": { "channels": ["SEO", "Ads"], "day1to30": ["Build MVP"], "day31to60": ["Launch"], "day61to90": ["Scale"] },
  "launch": [ { "step": 1, "task": "Register Company", "category": "Legal", "estimatedDuration": "1 Week", "dependencies": [] } ]
}`;
       
       const [groqData, dsData, geminiData] = await Promise.all([
          executePrompt('groq', groqPrompt).catch(e => { console.error('Groq block failed', e); return {}; }),
          executePrompt('openrouter', dsPrompt).catch(e => { console.error('OpenRouter block failed', e); return {}; }),
          executePrompt('gemini', geminiPrompt).catch(e => { console.error('Gemini block failed', e); return {}; })
       ]);
       
       result = { ...groqData, ...dsData, ...geminiData };

    } else {
      const prompt = `You are an expert business analyst. Analyze this business idea and return a comprehensive JSON object.
    
Business Details:
Title: ${report.idea?.name}
Description: ${report.idea?.problem}
Audience: ${report.idea?.targetUsers}
Industry: ${report.idea?.industry}
Budget: ${report.idea?.budget}
Stage: ${report.idea?.stage}
Team Size: ${report.idea?.teamSize}

Return ONLY this EXACT JSON structure, populated with your analysis:
{
  "scores": {
    "overall": 85,
    "market": 80,
    "revenue": 90,
    "competition": 75,
    "risk": 82,
    "investor": 88
  },
  "verdict": "Viable",
  "summary": "Summary of the business.",
  "market": {
    "tam": "Rs 5000 Crore",
    "sam": "Rs 500 Crore",
    "som": "Rs 50 Crore",
    "growth": "18%",
    "customers": "Who buys this",
    "opportunity": "Opportunity text"
  },
  "competitors": [
    { "name": "Comp 1", "type": "Direct", "weakness": "High price", "price": "High" }
  ],
  "financial": {
    "startupCost": "Rs 25 Lakhs",
    "monthlyBurn": "Rs 2 Lakhs",
    "breakEvenMonths": 12,
    "year1Revenue": "Rs 18 Lakhs",
    "year2Revenue": "Rs 45 Lakhs",
    "year3Revenue": "Rs 1.2 Crore"
  },
  "legal": {
    "recommended": "Private Limited",
    "reason": "Why",
    "registrations": [
      { "name": "GST", "cost": "0", "days": "3-5", "priority": "High" }
    ]
  },
  "team": {
    "year1": [{ "role": "CEO", "salary": "1L", "when": "Now" }],
    "year2": [{ "role": "CTO", "salary": "1.5L", "when": "Later" }]
  },
  "risks": [
    { "name": "Market Risk", "level": "Medium", "mitigation": "Action" }
  ],
  "gtm": {
    "channels": ["SEO", "Ads"],
    "day1to30": ["Build MVP"],
    "day31to60": ["Launch"],
    "day61to90": ["Scale"]
  },
  "launch": [
    { "task": "Register Company", "category": "Legal", "days": "5", "order": 1 }
  ]
}`

      result = await generateWithOllama(prompt);
    }

    // Save success
    await db.report.update({
      where: { id: report.id },
      data: {
        status: 'DONE',
        marketData: result.market,
        competitorData: result.competitors,
        riskData: result.risks,
        financialData: result.financial,
        teamData: result.team,
        gtmData: result.gtm,
        businessFormationData: result.legal,
        complianceData: result.compliance,
        technologyData: result.technology,
        infrastructureData: result.infrastructure,
        sopData: result.operations,
        fundingData: result.funding,
        pitchDeckData: result.pitchDeck,
        launchChecklistData: result.launch,
        overallScore: result.scores?.overall,
        marketScore: result.scores?.market,
        revenueScore: result.scores?.revenue,
        moatScore: result.scores?.competition,
        riskScore: result.scores?.risk,
        investorScore: result.scores?.investor,
        verdict: result.verdict || 'FUND'
      }
    })

    return result
  } catch (error: any) {
    console.error('Orchestrator error:', error)
    // Save failure
    await db.report.update({
      where: { id: report.id },
      data: {
        status: 'FAILED',
        marketData: { error: error.message }
      }
    })
    throw error
  }
}
