# InsureCore
### Digital Insurance Policy & Claims Management Platform

InsureCore is a demo insurance management application built to demonstrate basic insurance product browsing, policy creation, and claims submission.

## Features

- Insurance product listing
- Customer name input
- Basic policy creation
- Policy details display
- Insurance claim submission
- Claim tracking
- REST API using Express.js
- Responsive frontend using Next.js and Tailwind CSS

## Technology Stack

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- REST API

## Project Structure

```text
InsureCore/
├── api/
│   ├── index.js
│   └── package.json
├── web/
│   ├── app/
│   │   └── page.tsx
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/aniketrajpanday/InsureCore.git
cd InsureCore
```

### 2. Start Backend

```bash
cd api
npm install
node index.js
```

Backend runs at:

`http://localhost:5000`

### 3. Start Frontend

Open another terminal:

```bash
cd web
npm install
npm run dev
```

Frontend runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API status |
| GET | `/api/products` | Get insurance products |
| GET | `/api/policies` | Get policies |
| POST | `/api/policies` | Create a policy |
| GET | `/api/claims` | Get claims |
| POST | `/api/claims` | Submit a claim |

## Demo Workflow

1. Open the application.
2. Enter customer details.
3. Browse insurance products.
4. Create an insurance policy.
5. Select the created policy.
6. Submit a claim.
7. View claim status in Claims Tracking.

## Current Implementation Limitations

This repository contains a basic working demonstration, not a complete production-ready insurance platform.

- Data is stored in memory and resets when the backend restarts.
- Authentication and role-based access control are not implemented.
- No PostgreSQL or Redis integration.
- No advanced underwriting or premium calculation engine.
- No claim approval, appeal, or settlement workflow.
- No real payment or insurance provider integration.
- Automated testing, Docker, CI/CD and cloud deployment are not yet implemented.

## Future Enhancements

- Secure authentication and role management
- PostgreSQL database integration
- Advanced premium and eligibility engine
- Underwriting workflow
- Claim assessment and approval
- Payment and settlement integration
- Audit logs and automated testing
- Docker-based deployment

## Project Status

**Demo MVP – Basic policy and claims management functionality.**

Developed as part of the Orion LMS Technical Skills Evaluation Project.

## Repository

https://github.com/aniketrajpanday/InsureCore
