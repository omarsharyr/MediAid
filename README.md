# MediAid - AI-Powered Telehealth Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.1+-blue.svg)](https://www.typescriptlang.org/)

## Overview

MediAid is a comprehensive AI-powered telehealth platform designed for Bangladesh and the Bangladeshi diaspora. It provides fast, affordable, multilingual healthcare access through AI triage, verified medicine ordering, and teleconsultations.

### Key Features

- **AI Symptom Triage**: Intelligent symptom assessment with safety guardrails
- **Multilingual Support**: Bangla and English with real-time translation
- **Teleconsultations**: WebRTC-based video consultations with verified doctors
- **e-Prescriptions**: Digital prescriptions with QR codes and authenticity checks
- **Medicine Ordering**: Verified pharmacy integration with delivery tracking
- **OCR Recognition**: Prescription scanning and validation
- **Mobile & Web**: Cross-platform availability

## Architecture

### Microservices
- **auth-service**: Authentication, authorization, OTP verification
- **user-service**: User profiles, KYC verification
- **doctor-service**: Doctor scheduling, licensure management
- **consult-service**: Appointment booking, WebRTC signaling
- **rx-service**: e-Prescription generation and management
- **pharmacy-service**: Inventory, orders, delivery tracking
- **payment-service**: Multi-gateway payment processing
- **ai-service**: Symptom triage, OCR, translation, AI scribe
- **analytics-service**: Health insights and dashboards
- **notification-service**: Email, SMS, push notifications
- **admin-service**: Moderation, verification, audits

### Frontend Applications
- **Web App** (Next.js): Responsive web application
- **Mobile App** (React Native): iOS and Android applications

## Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL or MongoDB
- Redis

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd MediAid
```

2. Install dependencies:
```bash
npm run setup
```

3. Start development environment:
```bash
npm run dev
```

This will start all microservices and the web application.

## Development

### Project Structure
```
MediAid/
├── apps/
│   ├── web/                 # Next.js web application
│   └── mobile/              # React Native mobile app
├── services/
│   ├── auth-service/        # Authentication & authorization
│   ├── user-service/        # User management
│   ├── doctor-service/      # Doctor profiles & scheduling
│   ├── consult-service/     # Consultations & appointments
│   ├── rx-service/          # Prescription management
│   ├── pharmacy-service/    # Pharmacy integration
│   ├── payment-service/     # Payment processing
│   ├── ai-service/          # AI/ML capabilities
│   ├── analytics-service/   # Data analytics
│   ├── notification-service/# Notifications
│   └── admin-service/       # Admin & moderation
├── packages/
│   └── shared/              # Shared utilities & types
└── infrastructure/
    ├── database/            # Database schemas & migrations
    ├── docker/              # Docker configurations
    └── kubernetes/          # K8s deployment files
```

### Running Individual Services

```bash
# Start specific service
cd services/auth-service
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## Technology Stack

### Backend
- **Node.js** with Express/NestJS
- **TypeScript** for type safety
- **PostgreSQL/MongoDB** for data persistence
- **Redis** for caching and sessions
- **Docker** for containerization
- **WebRTC** for video consultations

### Frontend
- **Next.js 13+** with App Router
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Socket.IO** for real-time features

### AI/ML
- **OpenAI API** for symptom triage and scribe
- **Whisper** for speech recognition
- **Tesseract.js** for OCR
- **Google Translate API** for translation

### Infrastructure
- **Kubernetes** for orchestration
- **Prometheus & Grafana** for monitoring
- **NGINX** for load balancing
- **MinIO/S3** for object storage

## Payment Integration

### Bangladesh
- bKash API integration
- Nagad payment gateway
- Standard bank card processing

### International
- Stripe for global payments
- PayPal integration
- Multi-currency support

## Security & Compliance

- **HIPAA-like** data protection
- **GDPR compliance** for EU users
- **Field-level encryption** for sensitive data
- **Audit logging** for all medical actions
- **Role-based access control** (RBAC)

## Monitoring & Observability

- **OpenTelemetry** for distributed tracing
- **Prometheus** metrics collection
- **Grafana** dashboards
- **ELK/EFK** stack for logging
- **PagerDuty** for alerting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, please contact:
- Email: support@mediaid.com
- Docs: [Documentation](https://docs.mediaid.com)
- Issues: [GitHub Issues](https://github.com/mediaid/platform/issues)

## Roadmap

- [ ] MVP: Basic triage → consult → prescription flow
- [ ] AI symptom checker with Bangla support
- [ ] WebRTC video consultations
- [ ] e-Prescription system
- [ ] Pharmacy integration
- [ ] Mobile applications
- [ ] Advanced analytics dashboard
- [ ] Public health insights
- [ ] Chronic care management
- [ ] Lab integration
