import { NextResponse } from 'next/server';
import { executePrompt } from '@/lib/ai/cloud';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { idea, industry, geo } = body;
    
    const prompt = `You are an expert branding agency. The user has a startup idea:
Idea: ${idea}
Industry: ${industry}
Geography: ${geo}

Generate exactly 6 highly brandable, creative, and memorable startup names.
Return exactly this JSON structure (an array of objects) and nothing else:
[
  { "name": "Name1", "tagline": "Tagline 1", "domain_com": "name1.com", "domain_in": "name1.in", "rationale": "Why this works well." }
]
`;

    // Leverage our newly enhanced cloud API router (it will use Groq, or fallback if needed)
    let result = await executePrompt('groq', prompt);
    
    // Ensure it returns an array
    if (!Array.isArray(result) && result.names) {
        result = result.names;
    } else if (!Array.isArray(result)) {
        result = Object.values(result).find(val => Array.isArray(val)) || [result];
    }
    
    return NextResponse.json({ data: result });
  } catch (error: any) {
    console.error('Name generator error:', error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
