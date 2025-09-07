const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Mock symptom data
const symptomDatabase = {
  'fever': { severity: 'medium', category: 'general', urgency: 'monitor' },
  'headache': { severity: 'low', category: 'neurological', urgency: 'monitor' },
  'chest pain': { severity: 'high', category: 'cardiac', urgency: 'immediate' },
  'difficulty breathing': { severity: 'high', category: 'respiratory', urgency: 'immediate' },
  'cough': { severity: 'low', category: 'respiratory', urgency: 'monitor' },
  'stomach pain': { severity: 'medium', category: 'gastrointestinal', urgency: 'moderate' },
  'nausea': { severity: 'low', category: 'gastrointestinal', urgency: 'monitor' },
  'dizziness': { severity: 'medium', category: 'neurological', urgency: 'moderate' }
};

// Emergency keywords
const emergencyKeywords = [
  'chest pain', 'difficulty breathing', 'severe bleeding', 'unconscious',
  'stroke', 'heart attack', 'severe pain', 'can\'t breathe'
];

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    service: 'ai-service',
    timestamp: new Date().toISOString() 
  });
});

// AI service status
app.get('/api/ai/status', (req, res) => {
  res.json({ 
    message: 'AI service is running',
    endpoints: [
      'GET /health',
      'GET /api/ai/status',
      'POST /api/ai/triage',
      'POST /api/ai/analyze-symptoms'
    ]
  });
});

// Symptom triage endpoint
app.post('/api/ai/triage', (req, res) => {
  const { symptoms, age, gender, medicalHistory } = req.body;
  
  if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Please provide symptoms as an array'
    });
  }

  // Analyze symptoms
  let highestSeverity = 'low';
  let urgentCare = false;
  let categories = new Set();
  let recommendations = [];

  symptoms.forEach(symptom => {
    const normalizedSymptom = symptom.toLowerCase();
    
    // Check for emergency keywords
    if (emergencyKeywords.some(keyword => normalizedSymptom.includes(keyword))) {
      urgentCare = true;
      highestSeverity = 'critical';
    }

    // Check symptom database
    const symptomData = symptomDatabase[normalizedSymptom];
    if (symptomData) {
      categories.add(symptomData.category);
      
      if (symptomData.severity === 'high' && highestSeverity !== 'critical') {
        highestSeverity = 'high';
      } else if (symptomData.severity === 'medium' && highestSeverity === 'low') {
        highestSeverity = 'medium';
      }

      if (symptomData.urgency === 'immediate') {
        urgentCare = true;
      }
    }
  });

  // Generate recommendations based on severity
  if (urgentCare || highestSeverity === 'critical') {
    recommendations = [
      'Seek immediate medical attention',
      'Go to emergency room or call ambulance',
      'Do not delay treatment'
    ];
  } else if (highestSeverity === 'high') {
    recommendations = [
      'Schedule urgent care visit',
      'Contact your doctor today',
      'Monitor symptoms closely'
    ];
  } else if (highestSeverity === 'medium') {
    recommendations = [
      'Schedule doctor appointment within 1-2 days',
      'Monitor symptoms',
      'Rest and stay hydrated'
    ];
  } else {
    recommendations = [
      'Monitor symptoms for 24-48 hours',
      'Rest and stay hydrated',
      'Contact doctor if symptoms worsen'
    ];
  }

  res.json({
    success: true,
    analysis: {
      severity: highestSeverity,
      urgentCare,
      categories: Array.from(categories),
      confidence: 0.85,
      recommendations,
      symptoms: symptoms.map(s => ({
        symptom: s,
        matched: symptomDatabase[s.toLowerCase()] ? true : false
      }))
    },
    timestamp: new Date().toISOString()
  });
});

// Analyze symptoms (alternative endpoint)
app.post('/api/ai/analyze-symptoms', (req, res) => {
  const { description } = req.body;
  
  if (!description || typeof description !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Please provide a symptom description'
    });
  }

  // Simple keyword extraction from description
  const foundSymptoms = [];
  const descriptionLower = description.toLowerCase();
  
  Object.keys(symptomDatabase).forEach(symptom => {
    if (descriptionLower.includes(symptom)) {
      foundSymptoms.push(symptom);
    }
  });

  // Check for emergency keywords
  const hasEmergency = emergencyKeywords.some(keyword => 
    descriptionLower.includes(keyword)
  );

  res.json({
    success: true,
    extractedSymptoms: foundSymptoms,
    hasEmergencyIndicators: hasEmergency,
    suggestedActions: hasEmergency 
      ? ['Seek immediate medical attention']
      : ['Use the symptom triage for detailed analysis'],
    confidence: foundSymptoms.length > 0 ? 0.75 : 0.40,
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(port, '0.0.0.0', () => {
  console.log(`AI service running on port ${port}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
