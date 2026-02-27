'use client';

import { 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  Target,
  FileText,
  Award
} from 'lucide-react';
import type { ResumeAnalysis } from '@/lib/aiAnalyzer';

interface Props {
  analysis: ResumeAnalysis;
}

export default function AnalysisResults({ analysis }: Props) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getBarColor = (score: number) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="space-y-8">
      {/* ATS Score Card */}
      <div className="bg-white rounded-lg shadow-xl p-8">
        <div className="text-center">
          <Award className="w-16 h-16 mx-auto mb-4 text-indigo-600" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">ATS Score</h2>
          <div className={`text-6xl font-bold mb-4 ${getScoreColor(analysis.atsScore)}`}>
            {analysis.atsScore}
            <span className="text-3xl">/100</span>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {analysis.overallRecommendation}
          </p>
        </div>
      </div>

      {/* Topic Scores Visualization */}
      <div className="bg-white rounded-lg shadow-xl p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
          <Target className="w-6 h-6 mr-2 text-indigo-600" />
          Section Analysis
        </h3>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Bar Chart */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-4">Score by Section</h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analysis.topicScores}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="topic" angle={-45} textAnchor="end" height={100} />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                  {analysis.topicScores.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getBarColor(entry.score)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar Chart */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-4">Overall Profile</h4>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={analysis.topicScores}>
                <PolarGrid />
                <PolarAngleAxis dataKey="topic" />
                <PolarRadiusAxis domain={[0, 100]} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#4f46e5"
                  fill="#4f46e5"
                  fillOpacity={0.6}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic Details */}
        <div className="mt-6 space-y-3">
          {analysis.topicScores.map((topic, index) => (
            <div key={index} className="border-l-4 border-indigo-500 pl-4 py-2">
              <div className="flex justify-between items-center mb-1">
                <span className="font-medium text-gray-900">{topic.topic}</span>
                <span className={`font-bold ${getScoreColor(topic.score)}`}>
                  {topic.score}/100
                </span>
              </div>
              <p className="text-sm text-gray-600">{topic.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Match Analysis */}
      <div className="bg-white rounded-lg shadow-xl p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
          <CheckCircle2 className="w-6 h-6 mr-2 text-indigo-600" />
          Skills Match Analysis
        </h3>
        
        <div className="space-y-6">
          {analysis.skillsMatch.map((category, index) => (
            <div key={index} className="border rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-semibold text-gray-900">{category.category}</h4>
                <span className={`text-2xl font-bold ${getScoreColor(category.score)}`}>
                  {category.score}%
                </span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-green-600 mb-2">✓ Matched Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {category.matched.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                {category.missing.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-red-600 mb-2">✗ Missing Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {category.missing.map((skill, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths and Improvements */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Strengths */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <CheckCircle2 className="w-6 h-6 mr-2 text-green-600" />
            Key Strengths
          </h3>
          <ul className="space-y-3">
            {analysis.strengths.map((strength, index) => (
              <li key={index} className="flex items-start">
                <CheckCircle2 className="w-5 h-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{strength}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Improvements */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-orange-600" />
            Suggested Improvements
          </h3>
          <ul className="space-y-3">
            {analysis.improvements.map((improvement, index) => (
              <li key={index} className="flex items-start">
                <AlertCircle className="w-5 h-5 mr-2 text-orange-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{improvement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Additional Scores */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Formatting */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900 flex items-center">
              <FileText className="w-6 h-6 mr-2 text-indigo-600" />
              Formatting
            </h3>
            <span className={`text-3xl font-bold ${getScoreColor(analysis.formatting.score)}`}>
              {analysis.formatting.score}/100
            </span>
          </div>
          {analysis.formatting.issues.length > 0 && (
            <ul className="space-y-2">
              {analysis.formatting.issues.map((issue, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start">
                  <span className="mr-2">•</span>
                  <span>{issue}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Content Quality */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">Content Quality</h3>
            <span className={`text-3xl font-bold ${getScoreColor(analysis.content.score)}`}>
              {analysis.content.score}/100
            </span>
          </div>
          <ul className="space-y-2">
            {analysis.content.suggestions.map((suggestion, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-start">
                <span className="mr-2">•</span>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Missing Keywords */}
      {analysis.missingKeywords.length > 0 && (
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <AlertCircle className="w-6 h-6 mr-2 text-red-600" />
            Missing Keywords
          </h3>
          <p className="text-gray-600 mb-4">
            These important keywords from the job description are missing from your resume:
          </p>
          <div className="flex flex-wrap gap-2">
            {analysis.missingKeywords.map((keyword, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-red-50 border border-red-200 text-red-800 rounded-lg text-sm font-medium"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
