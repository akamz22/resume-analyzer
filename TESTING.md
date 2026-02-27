# Sample Test Data

Use these sample inputs to test the application during development.

## Sample Resume Text (for creating test PDFs)

```
JOHN DOE
Senior Software Engineer
Email: john.doe@email.com | Phone: (555) 123-4567
LinkedIn: linkedin.com/in/johndoe | GitHub: github.com/johndoe

PROFESSIONAL SUMMARY
Experienced Full-Stack Software Engineer with 5+ years of expertise in building scalable web applications using modern technologies. Proven track record of delivering high-quality solutions in fast-paced environments.

TECHNICAL SKILLS
- Languages: JavaScript, TypeScript, Python, Java
- Frontend: React, Next.js, Vue.js, HTML5, CSS3
- Backend: Node.js, Express, Django, Spring Boot
- Databases: PostgreSQL, MongoDB, Redis
- Cloud: AWS (EC2, S3, Lambda), Azure, Google Cloud
- DevOps: Docker, Kubernetes, CI/CD, GitHub Actions
- Tools: Git, Jest, Webpack, npm

PROFESSIONAL EXPERIENCE

Senior Software Engineer | Tech Corp Inc. | Jan 2021 - Present
- Led development of microservices architecture serving 1M+ users
- Implemented CI/CD pipelines reducing deployment time by 60%
- Mentored team of 5 junior developers
- Optimized database queries improving response time by 40%

Software Engineer | StartupXYZ | Jun 2019 - Dec 2020
- Built responsive web applications using React and Node.js
- Collaborated with cross-functional teams to deliver features
- Reduced page load time by 50% through performance optimization
- Implemented automated testing achieving 90% code coverage

Junior Developer | DevShop LLC | Aug 2018 - May 2019
- Developed and maintained e-commerce platform features
- Fixed bugs and implemented unit tests
- Participated in code reviews and agile ceremonies

EDUCATION
Bachelor of Science in Computer Science
State University | Graduated: May 2018
GPA: 3.7/4.0

CERTIFICATIONS
- AWS Certified Solutions Architect - Associate
- MongoDB Certified Developer

PROJECTS
- Open Source Contributor: React, Node.js ecosystem (500+ stars)
- Personal Blog Platform: Built with Next.js and PostgreSQL
```

## Sample Job Descriptions

### Example 1: Senior Full Stack Developer

```
About the Role:
We're seeking a Senior Full Stack Developer to join our growing engineering team. You'll be responsible for designing and implementing scalable web applications that serve millions of users.

Requirements:
- 5+ years of experience in full-stack development
- Strong proficiency in React and Next.js
- Experience with Node.js and Express
- Solid understanding of TypeScript
- Experience with cloud platforms (AWS preferred)
- Knowledge of microservices architecture
- Experience with PostgreSQL or other relational databases
- Familiarity with Docker and containerization
- Strong problem-solving skills
- Excellent communication and teamwork abilities

Nice to Have:
- Experience with Python or Go
- Knowledge of GraphQL
- Experience with Kubernetes
- Background in mentoring junior developers
- Open source contributions

What We Offer:
- Competitive salary and equity
- Remote-first work environment
- Health, dental, and vision insurance
- Professional development budget
- Latest tech equipment

How to Apply:
Send your resume and cover letter to careers@company.com
```

### Example 2: Frontend Developer

```
Position: Frontend Developer

We're looking for a talented Frontend Developer to create beautiful and intuitive user interfaces for our SaaS platform.

Required Skills:
- 3+ years of experience with React
- Strong JavaScript/TypeScript skills
- Experience with modern CSS frameworks (Tailwind, styled-components)
- Understanding of responsive design principles
- Experience with state management (Redux, Context API)
- Knowledge of RESTful APIs
- Git version control proficiency

Responsibilities:
- Build and maintain frontend features
- Collaborate with designers and backend team
- Optimize application performance
- Write clean, maintainable code
- Participate in code reviews
- Stay updated with frontend trends

Bonus:
- Next.js experience
- Testing with Jest/React Testing Library
- UI/UX design skills
- Experience with animation libraries
```

### Example 3: Data Engineer

```
Data Engineer Position

Join our data team to build robust data pipelines and infrastructure!

Must Have:
- 4+ years experience in data engineering
- Strong Python programming skills
- Experience with Apache Spark or similar
- SQL expertise (PostgreSQL, MySQL)
- Knowledge of ETL processes
- Experience with cloud data warehouses (Snowflake, BigQuery)
- Understanding of data modeling
- Git and CI/CD experience

Key Responsibilities:
- Design and implement data pipelines
- Optimize data warehouse performance
- Ensure data quality and reliability
- Collaborate with data scientists
- Build scalable data infrastructure
- Monitor and troubleshoot data systems

Preferred:
- Experience with Apache Airflow
- Knowledge of Kafka or similar streaming platforms
- Experience with dbt
- Cloud certifications (AWS, GCP, Azure)
```

## Testing Checklist

When testing the application, verify:

1. **File Upload**
   - [ ] PDF files upload successfully
   - [ ] Word (.docx) files upload successfully
   - [ ] Files over 10MB are rejected
   - [ ] Invalid file types are rejected

2. **Job Description**
   - [ ] Minimum character requirement enforced (50 chars)
   - [ ] Long descriptions are handled properly
   - [ ] Special characters don't cause issues

3. **Analysis Results**
   - [ ] ATS score displays (0-100)
   - [ ] All charts render correctly
   - [ ] Skills are properly categorized
   - [ ] Suggestions are specific and actionable
   - [ ] Missing keywords are identified

4. **Error Handling**
   - [ ] Network errors show appropriate message
   - [ ] Rate limiting works as expected
   - [ ] Invalid API key shows clear error
   - [ ] Corrupted files are handled gracefully

5. **UI/UX**
   - [ ] Loading states display correctly
   - [ ] Mobile responsive design works
   - [ ] Colors match score ranges (red/yellow/green)
   - [ ] All interactive elements work

6. **Performance**
   - [ ] Analysis completes within 30 seconds
   - [ ] Large resumes are processed
   - [ ] Multiple analyses can be performed
   - [ ] No memory leaks during extended use

## Mock Analysis Response

For frontend testing without API calls:

```json
{
  "atsScore": 78,
  "strengths": [
    "Strong technical skills matching job requirements",
    "Relevant work experience with quantified achievements",
    "Clear professional summary aligned with role",
    "Good mix of technical and soft skills"
  ],
  "improvements": [
    "Add more keywords from the job description, particularly around cloud technologies",
    "Include specific project outcomes with metrics",
    "Expand on leadership and mentoring experience",
    "Add relevant certifications mentioned in JD",
    "Include experience with specific tools mentioned (e.g., GraphQL, Kubernetes)"
  ],
  "missingKeywords": [
    "GraphQL",
    "Kubernetes",
    "microservices",
    "API design",
    "system architecture"
  ],
  "skillsMatch": [
    {
      "category": "Technical Skills",
      "matched": ["React", "Next.js", "Node.js", "TypeScript", "AWS", "Docker"],
      "missing": ["GraphQL", "Kubernetes", "Go"],
      "score": 75
    },
    {
      "category": "Soft Skills",
      "matched": ["teamwork", "problem-solving", "communication"],
      "missing": ["leadership", "project management"],
      "score": 70
    }
  ],
  "formatting": {
    "score": 85,
    "issues": [
      "Consider adding section dividers for better readability",
      "Use consistent bullet point formatting throughout"
    ]
  },
  "content": {
    "score": 82,
    "suggestions": [
      "Add more quantifiable achievements in recent roles",
      "Expand on specific technologies used in each project",
      "Include brief description of company/project context"
    ]
  },
  "topicScores": [
    {
      "topic": "Experience",
      "score": 85,
      "description": "Strong relevant experience with measurable impact"
    },
    {
      "topic": "Skills",
      "score": 80,
      "description": "Good technical skills, some key skills missing"
    },
    {
      "topic": "Education",
      "score": 75,
      "description": "Relevant degree, could highlight relevant coursework"
    },
    {
      "topic": "Keywords",
      "score": 70,
      "description": "Missing some important keywords from job description"
    },
    {
      "topic": "Format",
      "score": 85,
      "description": "Clean structure, minor formatting improvements needed"
    }
  ],
  "overallRecommendation": "Your resume shows strong qualifications for this role with relevant experience and technical skills. To improve your ATS score, incorporate the missing keywords naturally into your experience descriptions, add specific metrics for recent achievements, and highlight your experience with microservices and cloud architecture."
}
```

## Testing Tips

1. **Start Simple**: Test with the provided sample data first
2. **Edge Cases**: Try very short/long resumes and job descriptions
3. **File Types**: Test both PDF and Word formats
4. **Rate Limiting**: Make multiple rapid requests to test limits
5. **Error Scenarios**: Test with invalid API keys, network issues
6. **Mobile**: Test on different screen sizes
7. **Browsers**: Test on Chrome, Firefox, Safari

---

Happy Testing! 🚀
