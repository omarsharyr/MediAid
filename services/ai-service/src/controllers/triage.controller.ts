import { Request, Response, NextFunction } from 'express';
import { TriageResult } from '../types/ai.types';
import { config } from '../config';

export const triageSymptoms = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { text, patientId, language = 'en' } = req.body;

    // Safety check for emergency keywords
    const isEmergency = checkEmergencyKeywords(text);
    
    if (isEmergency) {
      const emergencyResult: TriageResult = {
        id: `triage_${Date.now()}`,
        patientId: patientId || 'anonymous',
        input: { text },
        conditions: [{
          name: 'Emergency Situation Detected',
          confidence: 1.0,
          description: 'Based on your symptoms, this may require immediate medical attention.'
        }],
        urgency: 'emergency_now',
        advice: {
          do: [
            'Call emergency services immediately (999)',
            'Go to the nearest hospital emergency room',
            'Do not delay seeking medical care'
          ],
          dont: [
            'Do not wait for symptoms to worsen',
            'Do not try to self-treat',
            'Do not drive yourself if possible'
          ],
          redFlags: ['Any worsening of current symptoms']
        },
        recommendations: {
          immediateAction: 'Seek emergency medical care now',
        },
        createdAt: new Date(),
      };

      res.json({
        success: true,
        data: emergencyResult,
      });
      return;
    }

    // For now, return a mock response
    // In production, this would call OpenAI API
    const mockResult: TriageResult = {
      id: `triage_${Date.now()}`,
      patientId: patientId || 'anonymous',
      input: { text },
      conditions: [
        {
          name: 'Common Cold',
          confidence: 0.75,
          description: 'A viral infection affecting the upper respiratory tract with symptoms like runny nose, cough, and mild fever.'
        },
        {
          name: 'Allergic Rhinitis',
          confidence: 0.60,
          description: 'Inflammation of nasal passages due to allergens, causing sneezing, runny nose, and congestion.'
        }
      ],
      urgency: 'teleconsult_soon',
      advice: {
        do: [
          'Get plenty of rest and stay hydrated',
          'Use saline nasal rinse to clear nasal passages',
          'Consider over-the-counter pain relievers if needed',
          'Monitor your symptoms for changes'
        ],
        dont: [
          'Do not ignore worsening symptoms',
          'Avoid sharing personal items like towels or utensils',
          'Do not take antibiotics without a prescription'
        ],
        redFlags: [
          'High fever over 101.3°F (38.5°C)',
          'Difficulty breathing or shortness of breath',
          'Severe headache or sinus pain',
          'Symptoms lasting more than 10 days'
        ]
      },
      recommendations: {
        specialty: 'General Medicine',
        followUpIn: '2-3 days if symptoms persist or worsen'
      },
      createdAt: new Date(),
    };

    res.json({
      success: true,
      data: mockResult,
    });

  } catch (error) {
    next(error);
  }
};

function checkEmergencyKeywords(text: string): boolean {
  const lowercaseText = text.toLowerCase();
  return config.EMERGENCY_KEYWORDS.some(keyword => 
    lowercaseText.includes(keyword.toLowerCase())
  );
}
