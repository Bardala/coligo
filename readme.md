# Coligo - Learning Management System (Fullstack Challenge)

## 📋 Project Overview

This project was developed as part of the **Anyware Software Fullstack Challenge** - a modern Learning Management System (LMS) that presents student quizzes and announcements data for the current semester.

## 🎯 Challenge Requirements

### Frontend Requirements

- ✅ Built with **React and Redux** using **TypeScript**
- ✅ **Responsive design** that fits any screen size
- ✅ **Reusable components** throughout the application
- ✅ **Material UI** components for consistent design
- ✅ **Sidebar hover effects** - background/foreground changes to white on hover
- ✅ **Internationalization (i18n)** ready with translation packages
- ✅ **Authentication system** with login/logout functionality
- ✅ **Higher Order Component (HOC)** called `requireAuth` for route protection
- ✅ **Unit and integration tests** implementation

### Backend Requirements

- ✅ **Express.js/Nest.js** with **MongoDB**
- ✅ **Web service** to retrieve all announcement data
- ✅ **Web service** to retrieve all quiz data
- ✅ **Full CRUD operations** for announcements and quizzes

### Evaluation Criteria Met

- ✅ **Clean and structured code** with proper separation of concerns
- ✅ **Best practices** followed in both frontend and backend
- ✅ **Business rules** correctly implemented
- ✅ **Modern development practices** and patterns

## 🚀 Live Deployment

### Frontend Application

**URL:** https://coligo-xi.vercel.app/

### Backend API

**URL:** https://coligo.up.railway.app/

### API Documentation

**Swagger UI:** https://coligo.up.railway.app/api#/

### Application Screenshot

![Dashboard Screenshot](./imgs/DashboardScreenshot.png)
![Dashboard Screenshot](./imgs/ArabicDashboardScreenshot.png)

## 🛠 Technology Stack

### Frontend

- **React 19** with TypeScript
- **Material-UI (MUI)** v5 - Component library
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **TanStack Query (React Query)** - Server state management
- **React i18next** - Internationalization

### Backend

- **NestJS** - Progressive Node.js framework
- **MongoDB** with Mongoose ODM
- **Swagger/OpenAPI** - API documentation
- **Class Validator** - Input validation

## 📁 Project Structure

```
coligo/
├── frontend/                 # React TypeScript application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── hoc/            # Higher Order Components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # Redux store
│   │   └── types/          # TypeScript definitions
│   └── public/
│       └── locales/        # Translation files
└── backend/                # NestJS application
    └── src/
        ├── modules/        # Feature modules
        ├── config/         # Configuration
        └── database/       # Database setup
```

## 🎨 Key Features Implemented

### Authentication & Security

- **One-click login** without username/password requirements
- **Protected routes** using `requireAuth` HOC
- **Automatic redirects** based on authentication status
- **Session persistence** with Redux state management

### Dashboard Components

- **ExamsTime Card** - Prominent exam information with gradient design
- **Announcements Section** - Real-time announcements with author photos
- **WhatsDue Panel** - Upcoming quizzes and assignments
- **Responsive Layout** - Optimized for desktop, tablet, and mobile

### User Interface

- **Modern Sidebar** with gradient background and hover effects
- **Professional Header** with search, notifications, and user profile
- **Multi-language Support** - English & Arabic with RTL layout
- **Loading States** and error handling throughout
- **Consistent Color Scheme** - Green/teal theme (#00BFA6)

### Data Management

- **Real-time API Integration** with React Query
- **Efficient Caching** and background updates
- **Type-safe API** calls with TypeScript
- **Error Boundaries** and fallback UI

## 🔧 API Endpoints

### Announcements

- `GET /announcements` - Get all active announcements
- `GET /announcements/:id` - Get specific announcement
- `POST /announcements` - Create new announcement
- `PATCH /announcements/:id` - Update announcement
- `DELETE /announcements/:id` - Delete announcement

### Quizzes

- `GET /quizzes` - Get all quizzes and assignments
- `GET /quizzes/upcoming` - Get upcoming assessments
- `GET /quizzes/course?course=:name` - Filter by course
- `POST /quizzes` - Create new quiz/assignment
- `PATCH /quizzes/:id` - Update quiz
- `DELETE /quizzes/:id` - Delete quiz

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB instance
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Configure your MongoDB connection in .env
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Configure API URL in .env
npm start
```

## 📊 Implementation Details

### Custom Code Written

All code in this project was written from scratch specifically for this challenge. No boilerplate generators were used beyond the standard NestJS and Create React App setups.

### Development Time

**Total Development Time:** Approximately 16 hours

- Backend API: 3 hours
- Frontend Components: 5 hours
- Styling & Responsive Design: 5 hours
- Testing & Deployment: 3 hours

### Key Challenges Solved

1. **Responsive Design** - Complex layouts that work on all screen sizes
2. **Internationalization** - Full RTL support for Arabic language
3. **State Management** - Efficient data fetching with React Query
4. **Type Safety** - Comprehensive TypeScript implementation
5. **API Design** - RESTful endpoints with proper error handling

## 🧪 Testing

### Frontend Testing

- **Unit Tests** for components and utilities
- **Integration Tests** for user workflows
- **Custom Test Utilities** and mocks

<!-- ### Backend Testing

- **Unit Tests** for services and controllers
- **E2E Tests** for API endpoints
- **Database Integration Tests** -->

## 🌍 Internationalization

The application supports:

- **English** (default)
- **Arabic** with RTL layout support
- **Dynamic language switching**
- **Locale-based formatting**

## 📱 Responsive Design

- **Mobile-first approach**
- **Breakpoint optimization** for tablets and desktops
- **Touch-friendly interfaces**
- **Optimized images** and assets

## 🔒 Security Features

- **Input validation** on both frontend and backend
- **CORS configuration** for cross-origin requests
- **XSS protection** with proper data sanitization
- **Secure headers** and best practices

## 🚀 Deployment

### Frontend

- Deployed on **Vercel**
- Automatic CI/CD from main branch
- Environment variables configured

### Backend

- Deployed on **Railway**
- MongoDB hosted on **MongoDB Atlas**
- Automated deployments

---

**Built with ❤️ for the Anyware Software Fullstack Challenge**

_Delivery completed with all requirements met and optional deployment implemented._
