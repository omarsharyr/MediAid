'use client';

import Link from 'next/link';
import { useState } from 'react';
import { apiClient, SymptomTriageResponse } from '@/utils/api';

interface TriageResult {
  urgency: 'self_care' | 'teleconsult_soon' | 'seek_care_today' | 'emergency_now';
  conditions: {
    name: string;
    confidence: number;
    description: string;
  }[];
  advice: {
    do: string[];
    dont: string[];
    redFlags: string[];
  };
  recommendations: {
    specialty?: string;
    immediateAction?: string;
    followUpIn?: string;
  };
}

export default function TriagePage() {
  const [symptoms, setSymptoms] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [gender, setGender] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SymptomTriageResponse | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      // Split symptoms by comma or newline and filter empty strings
      const symptomList = symptoms
        .split(/[,\n]/)
        .map(s => s.trim())
        .filter(s => s.length > 0);
      
      if (symptomList.length === 0) {
        setError('Please enter at least one symptom');
        setIsLoading(false);
        return;
      }

      const response = await apiClient.analyzeSymptoms({
        symptoms: symptomList,
        age: age ? Number(age) : undefined,
        gender: gender || undefined,
      });
      
      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze symptoms');
    } finally {
      setIsLoading(false);
    }
  };

  const getUrgencyColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'seek_care_today': return 'bg-orange-100 text-orange-800';
      case 'emergency_now': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyText = (urgency: string) => {
    switch (urgency) {
      case 'self_care': return 'Self-care recommended';
      case 'teleconsult_soon': return 'Consider teleconsultation soon';
      case 'seek_care_today': return 'Seek medical care today';
      case 'emergency_now': return 'Seek emergency care immediately';
      default: return urgency;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center">
              <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">M</span>
              </div>
              <span className="ml-2 text-2xl font-bold text-gray-900">MediAid</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link
                href="/auth/login"
                className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
              >
                Login
              </Link>
              <Link
                href="/auth/register"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            AI Symptom Checker
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Describe your symptoms in your own words (Bangla or English) and get AI-powered health guidance.
            This is not a substitute for professional medical advice.
          </p>
        </div>

        {!result ? (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="symptoms" className="block text-sm font-medium text-gray-700 mb-2">
                  Tell us about your symptoms
                </label>
                <textarea
                  id="symptoms"
                  name="symptoms"
                  rows={6}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Example: I have been feeling tired for the past 3 days, with a runny nose and mild headache..."
                  required
                />
                <p className="mt-2 text-sm text-gray-500">
                  Be as detailed as possible. Include duration, severity, and any other relevant information.
                </p>
              </div>

              {error && (
                <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                    Age (optional)
                  </label>
                  <input
                    id="age"
                    name="age"
                    type="number"
                    min="0"
                    max="120"
                    value={age}
                    onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Your age"
                  />
                </div>

                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                    Gender (optional)
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={isLoading || !symptoms.trim()}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing symptoms...
                    </>
                  ) : (
                    'Analyze Symptoms'
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Urgency Level */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Analysis Results</h2>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(result.analysis.severity)}`}>
                  {result.analysis.severity.toUpperCase()} {result.analysis.urgentCare && '(URGENT)'}
                </span>
              </div>
              <p className="text-gray-600 mb-2">
                Confidence: {Math.round(result.analysis.confidence * 100)}%
              </p>
              {result.analysis.categories.length > 0 && (
                <div className="mb-3">
                  <p className="text-sm text-gray-600 mb-2">Medical Categories:</p>
                  <div className="flex flex-wrap gap-2">
                    {result.analysis.categories.map((category, index) => (
                      <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Analyzed Symptoms */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Analyzed Symptoms
              </h2>
              <div className="space-y-2">
                {result.analysis.symptoms.map((symptom, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <span className="text-gray-900">{symptom.symptom}</span>
                    <span className={`text-sm px-2 py-1 rounded ${symptom.matched ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                      {symptom.matched ? 'Recognized' : 'Unknown'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Recommendations
              </h2>
              <div className="space-y-3">
                {result.analysis.recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start p-3 bg-blue-50 rounded-lg">
                    <span className="text-blue-500 mr-3 mt-0.5">•</span>
                    <span className="text-gray-700">{recommendation}</span>
                  </div>
                ))}
              </div>
              
              {result.analysis.urgentCare && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start">
                    <span className="text-red-500 mr-3 mt-0.5">⚠️</span>
                    <div>
                      <h3 className="font-semibold text-red-800">Urgent Care Recommended</h3>
                      <p className="text-red-700 text-sm mt-1">
                        Based on your symptoms, you should seek immediate medical attention.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/doctors"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                Book Consultation
              </Link>
              <button
                onClick={() => {
                  setResult(null);
                  setSymptoms('');
                  setAge('');
                  setGender('');
                }}
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Check New Symptoms
              </button>
              <Link
                href="/pharmacies"
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Find Pharmacy
              </Link>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <span className="text-yellow-400">⚠️</span>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                Medical Disclaimer
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  This AI symptom checker is for informational purposes only and should not replace
                  professional medical advice, diagnosis, or treatment. Always consult with a qualified
                  healthcare provider for medical concerns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
