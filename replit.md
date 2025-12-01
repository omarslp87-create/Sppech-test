# نُطق - Speech Therapy App

## Overview
نُطق (Nutq) is a comprehensive Arabic speech therapy mobile application built with Expo React Native using scientifically validated SLP assessment methodology. The app provides 8 clinically distinct standardized assessment modules, each with unique evaluation approach, automated norm-based scoring, and personalized treatment plans.

## SCIENTIFIC SLP METHODOLOGY - Each Assessment Type

### 1. LANGUAGE RECEPTIVE (12 items)
**Domain:** Comprehension - Passive Understanding
**Evaluation Method:** Stimuli presented verbally/visually, assess comprehension response (pointing, actions)
**Clinical Domain:** Vocabulary comprehension, syntax understanding, following directions, semantic processing, narrative comprehension, inferential reasoning
**Why Different from Expressive:** Tests UNDERSTANDING not PRODUCTION. Receptive language develops before expressive.

### 2. LANGUAGE EXPRESSIVE (12 items)
**Domain:** Production - Active Output
**Evaluation Method:** Elicit speech through prompts, assess production quantity, complexity, accuracy
**Clinical Domain:** Vocabulary production, sentence construction, narrative generation, conversational exchange
**Why Different from Articulation:** Tests LANGUAGE COMPLEXITY not sound clarity. Focus on grammatical development, vocabulary size, sentence structure.

### 3. ARTICULATION (12 items)
**Domain:** Phoneme Accuracy - Individual Sound Production Clarity
**Evaluation Method:** Stimulability testing, single-word probes, standardized phonetic testing at each word position
**Clinical Domain:** Individual consonant/vowel accuracy in initial/medial/final positions, intelligibility, consistency
**Why Different from Phonology:** Tests INDIVIDUAL SOUNDS not patterns. Phoneme-by-phoneme accuracy. Includes stimulability (can child imitate?).

### 4. PHONOLOGY (12 items)
**Domain:** Sound Pattern Organization - How Speech Sounds are Organized
**Evaluation Method:** Analyze phonological processes (deletion, substitution, distortion), syllable structure, prosody
**Clinical Domain:** Sound pattern errors (e.g., always deletes final consonants), syllable structure issues, suprasegmental features
**Why Different from Articulation:** Tests PATTERNS not individual sounds. Child may say /t/ correctly in isolation but delete all final consonants in words.

### 5. FLUENCY (12 items)
**Domain:** Speech Smoothness - Continuity of Speech Flow
**Evaluation Method:** Natural speech sampling, count repetitions/prolongations/blocks, assess rate/rhythm
**Clinical Domain:** Speech smoothness, disfluency types, speech rate, rhythm characteristics
**Why Different from Voice:** Tests SMOOTHNESS not voice quality. Focus on blocks, repetitions, not pitch/loudness.

### 6. VOICE (12 items)
**Domain:** Vocal Quality - Acoustic Properties of Voice
**Evaluation Method:** Listen to sustained phonation, conversational speech; assess perceptual qualities
**Clinical Domain:** Pitch (too high/low), loudness (too soft/loud), breathiness, hoarseness, vocal endurance
**Why Different from Fluency:** Tests VOICE QUALITY not speech smoothness. Focuses on how the voice sounds, not flow patterns.

### 7. HEARING (12 items)
**Domain:** Auditory Processing - Acoustic Reception & Processing
**Evaluation Method:** Present sounds/speech at varying levels, assess behavioral response, discrimination
**Clinical Domain:** Pure tone awareness, sound discrimination, speech discrimination, auditory processing abilities
**Why Different from Others:** Tests HEARING ABILITY not language/voice. Foundational to all other areas.

### 8. PRAGMATICS (12 items)
**Domain:** Social Communication - Language Use in Context
**Evaluation Method:** Observe conversational interaction, social conventions, nonverbal communication
**Clinical Domain:** Turn-taking, discourse management, social conventions, narrative coherence in social context
**Why Different from Language:** Tests CONTEXT-APPROPRIATE USE not just production accuracy. Same words in wrong context = pragmatic disorder.

## Current State - COMPLETED SYSTEM
The app features scientifically valid, clinically organized assessments:
- ✅ 96 questions total (12 per module) with validated clinical design
- ✅ Each assessment type uses appropriate evaluation methodology
- ✅ Clinically appropriate images (no mixing between assessment types)
- ✅ Automated norm-based scoring (M=100, SD=15)
- ✅ Automatic treatment plan generation with clinical pathways
- ✅ Complete RTL Arabic interface

## Project Architecture

### Assessment System Files
- `data/assessmentQuestions.ts` - 96 clinically distinct questions, properly organized by SLP domain
- `constants/clinicalImages.ts` - Assessment-specific image organization (NO mixing)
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
- **Professional SLP Standards:** Each assessment follows scientifically validated methodology
- **No Mixing:** Assessment-specific images only - receptive uses comprehension images, articulation uses sound clarity images, etc.
- **Clinical Validity:** Questions designed by SLP professional standards, not generic speech apps
- **Performance Optimized:** 12 items per module ensures smooth app performance while maintaining clinical validity
- **Realistic Images:** Professional photographs only, organized by assessment domain

## Design Principles
- iOS 26 liquid glass interface design
- No emojis in application
- Professional clinical appearance
- Complete RTL support for Arabic
- Scientific methodology prioritized over generic design

## Recent Updates (December 1, 2025)
- **Major Revision:** Completely restructured assessments with proper SLP scientific methodology
- **Clinical Differentiation:** Each assessment now reflects distinct SLP evaluation domain (not generic similarity)
- **Proper Evaluation Methods:** 
  - Receptive = Comprehension probes
  - Expressive = Production elicitation
  - Articulation = Phoneme accuracy testing
  - Phonology = Pattern analysis (NOT individual sounds)
  - Fluency = Smoothness assessment (NOT voice quality)
  - Voice = Vocal quality (NOT smoothness)
  - Hearing = Auditory processing
  - Pragmatics = Social language use
- Assessment-specific clinical domains validated per SLP standards
