# نُطق - Speech Therapy App

## Overview
نُطق (Nutq) is a comprehensive Arabic speech therapy mobile application built with Expo React Native. The app provides 8 clinical-grade standardized assessment modules, automated norm-based scoring, and personalized treatment plans for speech-language therapy.

## Current State - COMPLETED SYSTEM
The app is fully functional with clinical assessment infrastructure:
- ✅ 8 Assessment modules (96 questions total, 12 per module) with clinical coverage
- ✅ OWLS-II format image display (distinct images for each answer option)
- ✅ Automated norm-based scoring (M=100, SD=15)
- ✅ Automatic treatment plan generation with clinical pathways
- ✅ Complete RTL Arabic interface

## Implemented Assessments (12 items each)
1. **Language Receptive** - Vocabulary, comprehension, spatial concepts
2. **Language Expressive** - Single words, sentences, narration
3. **Articulation** - Consonants, word positions, sound clarity
4. **Phonology** - Sound patterns and organization
5. **Fluency** - Speech smoothness and rhythm
6. **Voice** - Pitch, loudness, vocal quality
7. **Hearing** - Auditory processing and discrimination
8. **Pragmatics** - Social communication and discourse

## Features
1. **Image-Based Assessment**: OWLS-II format with one distinct image per answer option
2. **Clinical Scoring**: Norm-based standard scores, percentile ranks, severity categories
3. **Automated Treatment Plans**: Personalized therapy pathways with phases and activities
4. **Progress Tracking**: Exercise completion and assessment history
5. **Full RTL Support**: Proper Arabic text direction and layout

## Project Architecture

### Assessment System
- `data/assessmentQuestions.ts` - 96 clinical questions across 8 modules with image URLs
- `utils/assessmentScoring.ts` - Norm-based scoring (M=100, SD=15)
- `data/treatmentPlanGenerator.ts` - Automated treatment plan generator
- `screens/AssessmentScreenWithImages.tsx` - Image-based assessment UI
- `screens/AssessmentResultScreen.tsx` - Results with treatment plan display

### Navigation & Screens
- `navigation/RootNavigator.tsx` - Main navigation with auth flow
- `navigation/MainTabNavigator.tsx` - Bottom tab navigation

### Theme & Styling
- `constants/theme.ts` - Colors, spacing, typography
  - Primary: #FF6B9D (Pink)
  - Secondary: #4ECDC4 (Teal)
  - Accent: #FFD93D (Yellow)

## Technical Notes
- **Performance Optimization**: Reduced from 400 to 96 questions to ensure smooth performance
- **Image Mapping**: All 96 questions have distinct clinical images
- **Treatment Plans**: Generated with clinical severity categories (normal, below average, disordered)
- **No Animations**: Professional, realistic content display as requested

## Design Principles
- iOS 26 liquid glass interface design
- No emojis in application
- Professional clinical appearance
- Complete RTL support for Arabic

## Recent Updates (December 1, 2025)
- Fixed image display in assessment options (OWLS-II format)
- Integrated treatment plan generation and display
- Added image URLs to all 96 assessment questions
- Updated assessment result screen with full treatment plan visualization

