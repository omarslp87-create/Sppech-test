# نُطق - Speech Therapy App

## Overview
نُطق (Nutq) is a comprehensive Arabic speech therapy mobile application built with Expo React Native. The app provides language assessment tools, personalized treatment plans, pictorial exercises for articulation therapy, and session booking with speech therapy consultants.

## Current State
The app is fully functional with:
- Complete authentication system (parent/adult user types)
- Language assessment with 12 questions covering vocabulary, comprehension, articulation, and expression
- Three therapy paths: Articulation, Language Delay, and Expression
- Exercise system with all 28 Arabic letters and word examples
- Consultant booking system with 3 sample consultants
- Full RTL (Right-to-Left) Arabic layout support

## Features
1. **User Authentication**: Support for two user types - parents (managing children) and adults (self-treatment)
2. **Language Assessment**: Comprehensive questionnaire to determine language age and developmental delays
3. **Therapy Paths**: Personalized treatment paths based on assessment results
4. **Exercises**: Pictorial exercises for articulation therapy (similar to "لثغة" app)
5. **Consultant Booking**: Browse and book sessions with speech therapy specialists
6. **Progress Tracking**: Track exercise completion and assessment history

## Project Architecture

### Navigation
- `navigation/RootNavigator.tsx` - Main navigation container with auth flow
- `navigation/MainTabNavigator.tsx` - Bottom tab navigation (Home, Exercises, Consultants, Profile)

### Screens
- `screens/WelcomeScreen.tsx` - Welcome/onboarding screen
- `screens/AuthScreen.tsx` - Login/signup screen
- `screens/AddChildScreen.tsx` - Add child profile
- `screens/AssessmentScreen.tsx` - Language assessment questionnaire
- `screens/AssessmentResultScreen.tsx` - Assessment results and recommendations
- `screens/HomeScreen.tsx` - Main dashboard with progress
- `screens/ExercisesScreen.tsx` - Exercise library by therapy path
- `screens/ExerciseDetailScreen.tsx` - Individual exercise practice
- `screens/ConsultantsScreen.tsx` - Consultant listings and sessions
- `screens/ConsultantDetailScreen.tsx` - Consultant profile and booking
- `screens/BookingScreen.tsx` - Session booking confirmation
- `screens/ProfileScreen.tsx` - User profile and statistics
- `screens/SettingsScreen.tsx` - App settings
- `screens/ManageChildrenScreen.tsx` - Child profile management

### Data
- `types/index.ts` - TypeScript type definitions and Arabic letters data
- `utils/storage.ts` - AsyncStorage utilities for data persistence
- `data/assessmentQuestions.ts` - Assessment questions and scoring logic
- `data/therapyPaths.ts` - Therapy paths, exercises, and consultant data
- `contexts/AuthContext.tsx` - Authentication state management

### Theme
- `constants/theme.ts` - Colors, spacing, typography
  - Primary: #FF6B9D (Pink)
  - Secondary: #4ECDC4 (Teal)
  - Accent: #FFD93D (Yellow)
  - Success: #6BCB77 (Green)

## User Preferences
- Full RTL (Right-to-Left) Arabic support throughout the app
- No emojis in the application
- iOS 26 liquid glass interface design principles
- No drop shadows on cards/buttons except FAB component

## Recent Changes
- November 30, 2025: Initial implementation of complete speech therapy app
  - Authentication system with parent/adult user types
  - Language assessment with 12 questions
  - Three therapy paths with exercises
  - Consultant booking system
  - Full RTL Arabic layout support
