// import Anthropic from '@anthropic-ai/sdk';

// const client = new Anthropic({
//   apiKey: process.env.ANTHROPIC_API_KEY,
// });

// export interface ResumeAnalysis {
//   atsScore: number;
//   strengths: string[];
//   improvements: string[];
//   missingKeywords: string[];
//   skillsMatch: {
//     category: string;
//     matched: string[];
//     missing: string[];
//     score: number;
//   }[];
//   formatting: {
//     score: number;
//     issues: string[];
//   };
//   content: {
//     score: number;
//     suggestions: string[];
//   };
//   topicScores: {
//     topic: string;
//     score: number;
//     description: string;
//   }[];
//   overallRecommendation: string;
// }

// export async function analyzeResume(
//   resumeText: string,
//   jobDescription: string
// ): Promise<ResumeAnalysis> {
//   const prompt = `You are an expert ATS (Applicant Tracking System) and resume analyzer. Analyze the following resume against the job description and provide a comprehensive assessment.

// RESUME:
// ${resumeText}

// JOB DESCRIPTION:
// ${jobDescription}

// Provide a detailed analysis in the following JSON format:
// {
//   "atsScore": <number 0-100>,
//   "strengths": [<list of 3-5 key strengths>],
//   "improvements": [<list of 5-7 specific improvements>],
//   "missingKeywords": [<important keywords from job description missing in resume>],
//   "skillsMatch": [
//     {
//       "category": "<skill category like Technical Skills, Soft Skills, etc>",
//       "matched": [<skills that match>],
//       "missing": [<skills mentioned in JD but missing>],
//       "score": <0-100>
//     }
//   ],
//   "formatting": {
//     "score": <0-100>,
//     "issues": [<formatting issues found>]
//   },
//   "content": {
//     "score": <0-100>,
//     "suggestions": [<content improvement suggestions>]
//   },
//   "topicScores": [
//     {
//       "topic": "<topic name like Experience, Skills, Education, etc>",
//       "score": <0-100>,
//       "description": "<brief explanation>"
//     }
//   ],
//   "overallRecommendation": "<2-3 sentence summary recommendation>"
// }

// IMPORTANT: 
// - Be specific and actionable in your suggestions
// - Consider ATS compatibility (keyword matching, formatting, etc.)
// - Evaluate relevance to the job description
// - Provide realistic scores based on actual match quality
// - Response must be valid JSON only, no additional text`;

//   try {
//     const message = await client.messages.create({
//       model: 'claude-sonnet-4-20250514',
//       max_tokens: 4000,
//       temperature: 0.3,
//       messages: [
//         {
//           role: 'user',
//           content: prompt,
//         },
//       ],
//     });

//     const responseText = message.content[0].type === 'text' 
//       ? message.content[0].text 
//       : '';

//     // Clean up response and parse JSON
//     const cleanedResponse = responseText
//       .replace(/```json\n?/g, '')
//       .replace(/```\n?/g, '')
//       .trim();

//     const analysis: ResumeAnalysis = JSON.parse(cleanedResponse);
//     return analysis;
//   } catch (error) {
//     console.error('Error analyzing resume:', error);
//     throw new Error('Failed to analyze resume. Please try again.');
//   }
// }

// export async function generateDetailedSuggestions(
//   resumeText: string,
//   jobDescription: string,
//   focusArea: string
// ): Promise<string> {
//   const prompt = `As a resume expert, provide detailed suggestions for improving the "${focusArea}" section of this resume for the given job description.

// RESUME:
// ${resumeText}

// JOB DESCRIPTION:
// ${jobDescription}

// Provide specific, actionable recommendations for the ${focusArea} aspect. Be concrete with examples where possible.`;

//   try {
//     const message = await client.messages.create({
//       model: 'claude-sonnet-4-20250514',
//       max_tokens: 1500,
//       temperature: 0.5,
//       messages: [
//         {
//           role: 'user',
//           content: prompt,
//         },
//       ],
//     });

//     return message.content[0].type === 'text' 
//       ? message.content[0].text 
//       : '';
//   } catch (error) {
//     console.error('Error generating suggestions:', error);
//     throw new Error('Failed to generate suggestions');
//   }
// }




import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface ResumeAnalysis {
  atsScore: number;
  strengths: string[];
  improvements: string[];
  missingKeywords: string[];
  skillsMatch: {
    category: string;
    matched: string[];
    missing: string[];
    score: number;
  }[];
  formatting: {
    score: number;
    issues: string[];
  };
  content: {
    score: number;
    suggestions: string[];
  };
  topicScores: {
    topic: string;
    score: number;
    description: string;
  }[];
  overallRecommendation: string;
}

export async function analyzeResume(
  resumeText: string,
  jobDescription: string
): Promise<ResumeAnalysis> {
  const prompt = `You are an expert ATS (Applicant Tracking System) and resume analyzer. Analyze the following resume against the job description and provide a comprehensive assessment.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Provide a detailed analysis in the following JSON format:
{
  "atsScore": <number 0-100>,
  "strengths": [<list of 3-5 key strengths>],
  "improvements": [<list of 5-7 specific improvements>],
  "missingKeywords": [<important keywords from job description missing in resume>],
  "skillsMatch": [
    {
      "category": "<skill category like Technical Skills, Soft Skills, etc>",
      "matched": [<skills that match>],
      "missing": [<skills mentioned in JD but missing>],
      "score": <0-100>
    }
  ],
  "formatting": {
    "score": <0-100>,
    "issues": [<formatting issues found>]
  },
  "content": {
    "score": <0-100>,
    "suggestions": [<content improvement suggestions>]
  },
  "topicScores": [
    {
      "topic": "<topic name like Experience, Skills, Education, etc>",
      "score": <0-100>,
      "description": "<brief explanation>"
    }
  ],
  "overallRecommendation": "<2-3 sentence summary recommendation>"
}

IMPORTANT: 
- Be specific and actionable in your suggestions
- Consider ATS compatibility (keyword matching, formatting, etc.)
- Evaluate relevance to the job description
- Provide realistic scores based on actual match quality
- Response must be valid JSON only, no additional text`;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are an expert ATS and resume analyzer. Always return valid JSON only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const responseText = completion.choices[0]?.message?.content ?? "";

    // Safety: strip accidental code fences if model ever adds them
    const cleanedResponse = responseText
      .replace(/```json\n?/gi, "")
      .replace(/```\n?/g, "")
      .trim();

    const analysis: ResumeAnalysis = JSON.parse(cleanedResponse);
    return analysis;
  } catch (error) {
    console.error("Error analyzing resume:", error);
    throw new Error("Failed to analyze resume. Please try again.");
  }
}

export async function generateDetailedSuggestions(
  resumeText: string,
  jobDescription: string,
  focusArea: string
): Promise<string> {
  const prompt = `As a resume expert, provide detailed suggestions for improving the "${focusArea}" section of this resume for the given job description.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Provide specific, actionable recommendations for the ${focusArea} aspect. Be concrete with examples where possible.`;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      max_tokens: 1500,
      temperature: 0.5,
      messages: [
        {
          role: "system",
          content:
            "You are a resume writing expert. Give clear, structured, highly actionable suggestions.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const text = completion.choices[0]?.message?.content ?? "";
    return text;
  } catch (error) {
    console.error("Error generating suggestions:", error);
    throw new Error("Failed to generate suggestions");
  }
}
