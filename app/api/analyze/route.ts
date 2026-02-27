import { NextRequest, NextResponse } from 'next/server';
import { parseDocument, validateResumeText } from '@/lib/documentParser';
import { analyzeResume } from '@/lib/aiAnalyzer';
import { checkRateLimit } from '@/lib/rateLimiter';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const clientIp = request.headers.get('x-forwarded-for') || 
                     request.headers.get('x-real-ip') || 
                     'unknown';

    // Check rate limit
    const isAllowed = await checkRateLimit(clientIp);
    if (!isAllowed) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again after 10 minutes.' },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    const resumeFile = formData.get('resume') as File;
    const jobDescription = formData.get('jobDescription') as string;

    // Validation
    if (!resumeFile) {
      return NextResponse.json(
        { error: 'Resume file is required' },
        { status: 400 }
      );
    }

    if (!jobDescription || jobDescription.trim().length < 50) {
      return NextResponse.json(
        { error: 'Job description must be at least 50 characters' },
        { status: 400 }
      );
    }

    // Parse resume
    let resumeText: string;
    try {
      resumeText = await parseDocument(resumeFile);
    } catch (error) {
      return NextResponse.json(
        { error: 'Failed to parse resume. Please ensure it\'s a valid PDF or Word document.' },
        { status: 400 }
      );
    }

    // Validate resume content
    if (!validateResumeText(resumeText)) {
      return NextResponse.json(
        { error: 'Resume appears to be empty or too short. Please upload a valid resume.' },
        { status: 400 }
      );
    }

    // Analyze with AI
    const analysis = await analyzeResume(resumeText, jobDescription);

    return NextResponse.json({
      success: true,
      data: analysis,
    });

  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { 
        error: 'An error occurred during analysis. Please try again.',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
