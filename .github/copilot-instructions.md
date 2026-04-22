# E-BILAN by AFRIQUADIS - Project Instructions

## Project Overview
E-BILAN is a modern, professional healthcare assessment platform with:
- Responsive design (mobile, tablet, desktop)
- User authentication and profiles
- Intelligent health assessment module
- Online pharmacy catalog
- Community features
- Admin dashboard
- PDF report generation

## Technology Stack
- **Frontend**: Next.js 14+ with React, TypeScript, Tailwind CSS
- **Backend**: Node.js with Express
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Hosting**: Vercel (Frontend), Firebase Cloud Run (Backend)

## Color Scheme (AFRIQUADIS Branding)
- Primary: Orange (#FF9D00)
- Secondary: Blue (#003366)
- Accent: Black (#1A1A1A)
- Light: #F5F5F5

## Project Structure
```
ebilan/
├── frontend/           # Next.js frontend application
├── backend/            # Express.js backend API
├── shared/            # Shared utilities and types
├── .github/           # Documentation and configuration
└── .vscode/           # VS Code settings
```

## Getting Started
1. Install dependencies: `yarn install`
2. Configure Firebase credentials in `.env` files
3. Start development: `yarn dev`

## Development Guidelines
- Use TypeScript for type safety
- Follow Tailwind CSS for styling
- Maintain consistent folder structure
- Add tests for critical features
- Document API endpoints
