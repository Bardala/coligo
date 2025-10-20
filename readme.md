# Coligo - Learning Management System

A modern, full-stack Learning Management System (LMS) built with React, NestJS, and MongoDB. Coligo provides an intuitive platform for students and educators to manage courses, announcements, quizzes, and assignments.

## 🚀 Features

### Frontend

- **Modern React Dashboard** with Material-UI components
- **Multi-language Support** (English & Arabic) with RTL layout support
- **Responsive Design** optimized for desktop and mobile devices
- **Real-time Data** with React Query for efficient state management
- **Protected Routes** with authentication guard
- **Interactive UI** with loading states and error handling

### Backend

- **RESTful API** with NestJS framework
- **MongoDB Integration** with Mongoose ODM
- **Swagger Documentation** for API endpoints
- **Input Validation** with class-validator and DTOs
- **CORS Enabled** for cross-origin requests
- **Global Exception Handling**

## 🛠 Technology Stack

### Frontend

- **React 19** with TypeScript
- **Material-UI (MUI)** for component library
- **React Router** for navigation
- **Redux Toolkit** for state management
- **TanStack Query (React Query)** for server state
- **React i18next** for internationalization
- **Axios** for HTTP requests

### Backend

- **NestJS** with TypeScript
- **MongoDB** with Mongoose
- **Swagger/OpenAPI** for documentation
- **Class Validator** for DTO validation
- **Winston** for logging
- **Jest** for testing

## 📁 Project Structure

```
coligo/
├── frontend/                 # React TypeScript frontend
│   ├── public/
│   │   ├── locales/
│   │   │   ├── en/
│   │   │   │   └── translation.json
│   │   │   └── ar/
│   │   │       └── translation.json
│   │   └── index.html
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Dashboard/   # Dashboard-specific components
│   │   │   │   ├── Announcements.tsx
│   │   │   │   ├── ExamsTime.tsx
│   │   │   │   ├── WhatsDue.tsx
│   │   │   │   └── index.ts
│   │   │   ├── Header/      # Header icon components
│   │   │   │   ├── MailIcon.tsx
│   │   │   │   ├── NotificationIcon.tsx
│   │   │   │   ├── SearchBar.tsx
│   │   │   │   ├── UserGreeting.tsx
│   │   │   │   ├── UserPhoto.tsx
│   │   │   │   └── index.ts
│   │   │   ├── Layout/      # Layout components
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── MainContent.tsx
│   │   │   │   └── index.ts
│   │   │   ├── Sidebar/     # Sidebar components
│   │   │   │   ├── Logo.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── SidebarItem.tsx
│   │   │   │   ├── SidebarMenu.tsx
│   │   │   │   └── index.ts
│   │   │   ├── LanguageSwitcher.tsx
│   │   │   └── index.ts
│   │   ├── hoc/             # Higher Order Components
│   │   │   └── requireAuth.tsx
│   │   ├── hooks/           # Custom React hooks
│   │   │   ├── useAnnouncements.ts
│   │   │   ├── useQuizzes.ts
│   │   │   └── index.ts
│   │   ├── i18n/            # Internationalization
│   │   │   └── index.ts
│   │   ├── pages/           # Page components
│   │   │   ├── Announcements.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Home.tsx
│   │   │   └── Quizzes.tsx
│   │   ├── routes/          # Routing configuration
│   │   │   ├── paths.ts
│   │   │   └── index.ts
│   │   ├── services/        # API service layer
│   │   │   ├── api.ts
│   │   │   └── index.ts
│   │   ├── store/           # Redux store
│   │   │   ├── authSlice.ts
│   │   │   └── index.ts
│   │   ├── types/           # TypeScript definitions
│   │   │   ├── api.ts
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.tsx
│   │   ├── index.css
│   │   ├── theme.ts
│   │   └── global.d.ts
│   └── package.json
├── backend/                 # NestJS TypeScript backend
│   ├── src/
│   │   ├── modules/         # Feature modules
│   │   │   ├── announcements/ # Announcements management
│   │   │   │   ├── dto/
│   │   │   │   │   ├── create-announcement.dto.ts
│   │   │   │   │   └── update-announcement.dto.ts
│   │   │   │   ├── schemas/
│   │   │   │   │   └── announcement.schema.ts
│   │   │   │   ├── announcements.controller.ts
│   │   │   │   ├── announcements.service.ts
│   │   │   │   └── announcements.module.ts
│   │   │   └── quizzes/     # Quizzes management
│   │   │       ├── dto/
│   │   │       │   ├── create-quiz.dto.ts
│   │   │       │   └── update-quiz.dto.ts
│   │   │       ├── schemas/
│   │   │       │   └── quiz.schema.ts
│   │   │       ├── quizzes.controller.ts
│   │   │       ├── quizzes.service.ts
│   │   │       └── quizzes.module.ts
│   │   ├── config/          # Configuration
│   │   │   └── configuration.ts
│   │   ├── database/        # Database setup
│   │   │   └── database.module.ts
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   ├── app.service.ts
│   │   └── main.ts
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the backend directory:

```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/coligo
```

4. Start the development server:

```bash
npm run start:dev
```

The backend will be available at `http://localhost:3001` with Swagger documentation at `http://localhost:3001/api`

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:3001/api/v1
```

4. Start the development server:

```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## 📚 API Endpoints

### Announcements

- `GET /api/v1/announcements` - Get all announcements
- `GET /api/v1/announcements/:id` - Get announcement by ID
- `POST /api/v1/announcements` - Create new announcement
- `PATCH /api/v1/announcements/:id` - Update announcement
- `DELETE /api/v1/announcements/:id` - Delete announcement

### Quizzes

- `GET /api/v1/quizzes` - Get all quizzes/assignments
- `GET /api/v1/quizzes/upcoming` - Get upcoming quizzes
- `GET /api/v1/quizzes/course?course=:course` - Get quizzes by course
- `POST /api/v1/quizzes` - Create new quiz/assignment
- `PATCH /api/v1/quizzes/:id` - Update quiz
- `DELETE /api/v1/quizzes/:id` - Delete quiz

## 🎯 Key Features Implemented

### Frontend Architecture

- **Component-Based Structure** with clear separation of concerns
- **Dashboard Components** - ExamsTime, Announcements, WhatsDue
- **Layout Components** - Header, Sidebar, MainContent
- **Authentication HOC** - Route protection with requireAuth
- **Custom Hooks** - useAnnouncements, useQuizzes for data management
- **Service Layer** - API service abstraction
- **Type Safety** - Comprehensive TypeScript definitions

### Backend Architecture

- **Modular Structure** - Separate modules for announcements and quizzes
- **DTO Validation** - Data Transfer Objects with class-validator
- **MongoDB Schemas** - Mongoose schemas with TypeScript support
- **RESTful Controllers** - Clean API endpoints with Swagger documentation

### User Interface

- **Responsive Design** - Mobile-first approach with Material-UI
- **Internationalization** - Full English/Arabic support with RTL
- **Real-time Data** - Live updates with React Query
- **Loading States** - Comprehensive loading and error handling
- **Modern Styling** - Gradient themes and smooth animations

## 🔧 Development Scripts

### Backend

```bash
npm run start:dev    # Development mode with watch
npm run build        # Build project
npm run test         # Run unit tests
npm run test:e2e     # Run e2e tests
npm run lint         # Lint code
npm run format       # Format code with Prettier
```

### Frontend

```bash
npm start           # Development server
npm run build       # Production build
npm test            # Run tests
npm run lint        # Lint code
```

## 🌐 Internationalization

The application supports both English and Arabic with the following features:

- Automatic RTL layout switching for Arabic
- Language persistence across sessions
- Dynamic content translation
- Formatted dates and numbers based on locale

## 🗃 Database Models

### Announcement Schema

```typescript
{
  title: string;
  author: string;
  subject: string;
  message: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Quiz Schema

```typescript
{
  title: string;
  course: string;
  topic: string;
  dueTo: Date;
  type: "quiz" | "assignment";
  isActive: boolean;
  maxPoints: number;
  duration: number;
  createdAt: Date;
  updatedAt: Date;
}
```

Built with ❤️ using modern web technologies for an optimal learning experience.
