# Design Guidelines: Speech Therapy & Language Development App

## 1. Core Architecture

### Authentication & User Flow
- **Auth**: Email/password + Google Sign-In (required)
- **User Types**: Adult (self-treatment) or Parent (managing children)
- **Flow**: Welcome → Sign up → Adult: assessment / Parent: add child → assessment
- **Account**: Avatar selection, password reset, logout, delete account (double confirmation)

### Navigation Structure
**Tab Navigation** (4 tabs):
1. **Home** (الرئيسية) - Progress dashboard
2. **Exercises** (التمارين) - Exercise library
3. **Consultants** (الاستشاريون) - Therapist booking
4. **Profile** (حسابي) - Settings & profiles

**FAB**: "Start Daily Exercise" (بدء التمرين اليومي) - centered, 16px above tab bar

**RTL Critical**: All layouts support Arabic RTL. Back buttons right-side, mirror directional icons, right-align content.

## 2. Key Screens

### Home (Dashboard)
- **Header**: Transparent, greeting "مرحباً [Name]", notification bell (right)
- **Safe Area**: top = headerHeight + 32, bottom = tabBarHeight + 32
- **Content**: Child selector (parents) → Progress card (treatment path %) → "Continue Treatment" → Daily streak → Upcoming session → Quick stats

### Assessment Flow
- **Layout**: Full-screen modal, progress indicator (step X/Y), close button (left)
- **Safe Area**: top/bottom = insets + 32
- **Components**: Question card → Multiple choice (large tap targets) → Visual aids → Next/Previous footer
- **Results**: Celebration animation → Language age → Recommended path → "Start Treatment" CTA

### Exercises
- **Header**: "التمارين" + filter button (left)
- **Content**: Filter chips (articulation/vocabulary/comprehension) → Exercise cards with image (3:2 ratio), title, difficulty, completion badge, duration

### Exercise Detail
- **Layout**: Fixed (non-scrollable), title + close (left)
- **Components**: Large image → Audio controls + waveform → Record button (large, centered, colorful) → Playback → Visual feedback (green checkmark/message) → "Next Exercise" footer

### Consultants
- **Header**: "الاستشاريون" + search icon
- **Content**: Search bar → Specialty chips → Consultant cards (circular photo, name, credentials, rating/reviews, specialties, "View Profile")

### Consultant Profile
- **Content**: Photo + bio → Ratings/reviews → Calendar + time slots → Child selector (parents) → "Book Session" (sticky footer) → Pricing

### Profile
- **Header**: Transparent, "حسابي"
- **Content**: Avatar (large, editable) → Name/type → "Manage Children" card (parents) → Settings sections (Notifications, Treatment Plan, Sessions, Subscription, Help, About) → Logout → Delete Account

### Child Management (Parents)
- **Header**: "ملفات الأطفال" + add button (left)
- **Content**: Child cards (avatar, name, age) → Tap to edit → Add modal (avatar picker, name, age, assessment)

### Sessions
- **Header**: "جلساتي", segmented control (Upcoming/Past)
- **Content**: Session cards (consultant photo/name, date/time, child name, "Join"/"Rate"/"View Report", cancel/reschedule for upcoming)

## 3. Design System

### Colors
- **Primary**: #FF6B9D (warm pink - CTAs, progress)
- **Secondary**: #4ECDC4 (turquoise - accents)
- **Accent**: #FFD93D (yellow - achievements)
- **Success**: #6BCB77 (green - completion)
- **Background**: #F8F9FA
- **Surface**: #FFFFFF
- **Text Primary**: #2D3436
- **Text Secondary**: #636E72
- **Error**: #FF6B6B

### Typography (System: SF Pro/Roboto, Arabic support)
- **H1**: 28sp Bold
- **H2**: 24sp SemiBold
- **H3**: 20sp SemiBold
- **Body**: 16sp Regular
- **Body Bold**: 16sp SemiBold
- **Caption**: 14sp Regular
- **Button**: 16sp SemiBold

### Spacing
xs: 4, sm: 8, md: 16, lg: 24, xl: 32

### Components

**Cards**:
- White background, radius 16, padding 16
- Border: 1px #E8E8E8
- NO shadow by default

**Buttons**:
- Primary: Filled Primary, white text, radius 12, height 48
- Secondary: Outlined Primary, radius 12, height 48
- Press: Scale 0.97
- NO shadows

**FAB**:
- Size: 64x64, radius 32
- Primary gradient (diagonal), white icon (28)
- Shadow: offset {0,2}, opacity 0.10, radius 2

**Inputs**:
- Height 48, radius 12, padding 16
- Border: 1px #E8E8E8, focus: 2px Primary
- RTL text alignment

**Exercise Cards**:
- Image 3:2 ratio, radius 12
- Gradient overlay (bottom), white bold title
- Completion badge: top-right

## 4. Visual Assets

### Required
1. **Arabic Letters**: 28 illustrated (3 articulation variations each)
2. **Exercise Illustrations**: Mouth/tongue positions (10), action verbs (20), objects (30)
3. **Badges**: First exercise, 7-day streak, level complete, first session
4. **Avatars**: 8 diverse, cheerful, gender-neutral presets
5. **Icons**: Feather (@expo/vector-icons) + custom (microphone, audio, treatment, assessment)

### Style
- Flat design, soft shadows, rounded shapes
- Max 3 palette colors per illustration
- Child-friendly, cohesive aesthetic

## 5. Accessibility

- **Text**: Dynamic font scaling support
- **Contrast**: WCAG AA minimum (4.5:1 body text)
- **Touch**: Minimum 44x44 points
- **Audio**: Large, labeled controls
- **Feedback**: Clear visual/textual errors, optional voice instructions
- **Loading**: Skeleton screens, subtle spinners (avoid blocking)

## 6. Interactions

**Gestures**:
- Horizontal swipe: Switch child profiles
- Pull-to-refresh: Home, Sessions
- Long press: Exercise cards (favorite, skip)

**Feedback**:
- Haptic: Exercise completion, booking confirmation
- Animations (<300ms):
  - Confetti on assessment completion
  - Smooth progress bar fills
  - Card entrance (fade + slide)

## 7. Critical Rules

**DO**:
- RTL all layouts, navigation, text
- Use Primary for main CTAs, Secondary for accents
- Keep safe areas: top/bottom insets + appropriate spacing
- Mirror directional icons for RTL
- Scale touch targets minimum 44x44
- Use skeleton screens for loading

**DON'T**:
- Add drop shadows to cards/buttons (FAB only)
- Block UI with loading modals
- Use animations >300ms
- Ignore RTL text alignment
- Use less than 16sp for body text