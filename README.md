# AI Resume Analyzer

A modern, AI-powered resume analysis tool built with Next.js 15 that helps job seekers optimize their resumes for Applicant Tracking Systems (ATS) and job descriptions.

## Features

- 📄 **Document Upload**: Support for PDF and Word documents (.pdf, .doc, .docx)
- 🤖 **AI-Powered Analysis**: Uses Claude AI with RAG for intelligent resume evaluation
- 📊 **ATS Score**: Get your resume's compatibility score with ATS systems
- 📈 **Visual Analytics**: Interactive charts showing topic-wise performance
- 🎯 **Skills Matching**: Detailed breakdown of matched and missing skills
- 💡 **Actionable Suggestions**: Specific recommendations for improvement
- 🔒 **Rate Limiting**: Built-in protection against API abuse
- ⚡ **Modern UI**: Clean, responsive interface with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Anthropic Claude API (RAG-based analysis)
- **Document Parsing**: 
  - PDF: pdf-parse
  - Word: mammoth
- **Visualization**: Recharts
- **Rate Limiting**: rate-limiter-flexible
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Anthropic API Key ([Get one here](https://console.anthropic.com/))

## Installation

1. **Clone or download the project**

```bash
cd resume-analyzer
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
# Anthropic API Key (Required)
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Rate Limiting (Optional - defaults shown)
RATE_LIMIT_MAX=10
RATE_LIMIT_WINDOW_MS=60000
```

4. **Run the development server**

```bash
npm run dev
```

5. **Open your browser**

Navigate to `http://localhost:3000`

## Usage

1. **Upload Resume**: Click or drag-and-drop your resume (PDF or Word format, max 10MB)
2. **Paste Job Description**: Copy and paste the job description (minimum 50 characters)
3. **Analyze**: Click "Analyze Resume" button
4. **Review Results**: Get comprehensive analysis including:
   - Overall ATS Score
   - Topic-wise scores with visualizations
   - Skills match analysis
   - Strengths and improvements
   - Missing keywords
   - Formatting and content quality scores

## Project Structure

```
resume-analyzer/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # API endpoint for resume analysis
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page component
├── components/
│   └── AnalysisResults.tsx       # Results display component
├── lib/
│   ├── aiAnalyzer.ts             # AI analysis logic with RAG
│   ├── documentParser.ts         # PDF/Word parsing
│   └── rateLimiter.ts            # Rate limiting logic
├── public/                       # Static assets
├── .env.local.example            # Environment variables template
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies
├── tailwind.config.js            # Tailwind CSS config
└── tsconfig.json                 # TypeScript config
```

## API Endpoints

### POST `/api/analyze`

Analyzes a resume against a job description.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body:
  - `resume`: File (PDF or Word)
  - `jobDescription`: string

**Response:**
```json
{
  "success": true,
  "data": {
    "atsScore": 85,
    "strengths": [...],
    "improvements": [...],
    "missingKeywords": [...],
    "skillsMatch": [...],
    "formatting": {...},
    "content": {...},
    "topicScores": [...],
    "overallRecommendation": "..."
  }
}
```

## Configuration

### Rate Limiting

Adjust rate limiting in `.env.local`:

```env
RATE_LIMIT_MAX=10           # Max requests per window
RATE_LIMIT_WINDOW_MS=60000  # Time window in milliseconds (60000 = 1 minute)
```

### File Upload Limits

Default limits (configurable in `next.config.js`):
- Max file size: 10MB
- Allowed formats: PDF, DOC, DOCX

## Development

### Running Tests

```bash
npm test
```

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Features Breakdown

### AI Analysis Components

1. **ATS Score Calculation**: Comprehensive scoring based on keyword matching, formatting, and content quality
2. **Skills Matching**: Categorized analysis of technical, soft, and domain-specific skills
3. **Topic Scoring**: Section-by-section evaluation (Experience, Skills, Education, etc.)
4. **Improvement Suggestions**: Specific, actionable recommendations
5. **Keyword Analysis**: Identification of missing important keywords

### Visualizations

- **Radar Chart**: Overall profile across different resume sections
- **Bar Chart**: Individual section scores
- **Score Cards**: Quick overview of key metrics
- **Skill Tags**: Visual representation of matched/missing skills

## Security & Best Practices

- ✅ Rate limiting to prevent API abuse
- ✅ File type validation
- ✅ File size limits
- ✅ Input sanitization
- ✅ Error handling and user feedback
- ✅ Environment variable protection

## Troubleshooting

### Common Issues

**"Rate limit exceeded"**
- Wait for the rate limit window to reset
- Adjust `RATE_LIMIT_MAX` in `.env.local` if needed

**"Failed to parse resume"**
- Ensure file is a valid PDF or Word document
- Check file is not corrupted
- Verify file size is under 10MB

**"API Key Error"**
- Verify `ANTHROPIC_API_KEY` is set correctly in `.env.local`
- Ensure API key is valid and has sufficient credits

## Future Enhancements

- [ ] Support for more file formats (txt, rtf)
- [ ] Resume template suggestions
- [ ] Side-by-side comparison with job description
- [ ] Export analysis as PDF
- [ ] User authentication and history
- [ ] Batch processing for multiple resumes

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Open an issue on GitHub

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Anthropic Claude](https://www.anthropic.com/)
- Charts by [Recharts](https://recharts.org/)
- Icons by [Lucide](https://lucide.dev/)

---

**Note**: This tool provides suggestions to improve your resume but should not replace professional resume writing services or career counseling. Always review and customize the suggestions based on your specific situation.
