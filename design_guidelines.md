# SARVAI Design Guidelines

## Design Approach: Government-Tech System Design
**Reference:** Digital India Initiative, ISRO platforms
**Aesthetic:** Professional, data-driven, trustworthy government technology with futuristic AI capabilities
**Core Principle:** Minimal clutter, human-focused design that balances technical sophistication with accessibility

## Color Palette
Primary Blue: #2563eb
Supporting: White, Soft Gray (#f3f4f6, #e5e7eb)
Accents: Light gradient overlays (blue-to-transparent)
Background treatments: Abstract gradients, map-style subtle patterns

## Typography
**Font Families:** Inter (primary), Poppins or Montserrat (headings)
**Hierarchy:**
- Hero Title: 4xl-6xl, bold (700-800)
- Section Headers: 3xl-4xl, semibold (600)
- Card Titles: xl-2xl, semibold
- Body Text: base-lg, regular (400)
- Stats/Numbers: 3xl-5xl, bold

## Layout System
**Spacing Units:** Tailwind's 4, 6, 8, 12, 16, 20, 24 scale
**Container Strategy:**
- Public pages: max-w-7xl with px-4 to px-8
- Dashboard: Full-width with sidebar (w-64) + main content area
- Cards: p-6 to p-8 with rounded-xl

**Grid Patterns:**
- Features: 3-column grid (lg:grid-cols-3)
- Stats: 4-column (grid-cols-2 lg:grid-cols-4)
- Dashboard widgets: 2-column responsive grid

## Component Library

### Navigation
**Public Site:** Transparent header with logo, nav links, CTA button
**Dashboard:** Fixed sidebar (64px icons) with topbar (search, notifications, profile)

### Hero Section
Large gradient background with abstract map pattern overlay
Centered content with tagline, title, subtitle, dual CTA buttons
Height: min-h-screen or 80vh

### Feature Cards
Rounded corners (rounded-xl), soft shadows (shadow-lg)
Hover effects: scale-105, enhanced shadow
Icon (Lucide-react) + Title + Description structure
Gradient border or background accents

### Dashboard Widgets
Card-based layout with gradient backgrounds
Headers with icons and action buttons
Content: Charts (Recharts), stats, lists
Consistent padding and spacing within cards

### Data Visualizations
Line charts for AI forecast trends
Pie charts for citizen reports (verified vs unverified)
Bar charts for resource tracking
Simple, clean design with blue accent colors

### Buttons
Primary: bg-blue-600 with hover:bg-blue-700
Secondary: border with hover effects
On images: Backdrop blur (backdrop-blur-md) with semi-transparent background

### Interactive Elements
Smooth transitions: transition-all duration-300
Hover states: scale transformations, shadow enhancements
Framer Motion: fade-in, slide-up animations on scroll
Card hover: translate-y-1 with shadow increase

## Images

**Hero Section:** 
Large background image of India map with technology overlay or abstract satellite/weather visualization. Should convey AI-powered disaster monitoring. Semi-transparent gradient overlay to maintain text readability.

**About Section:**
Illustration of AI map visualization or disaster prediction interface mockup

**Live Disaster Map (Dashboard):**
Static India map mock with highlighted zones for floods/cyclones/landslides - can be colored overlays on regions

## Animations
**Philosophy:** Subtle, purposeful, not distracting
**Uses:**
- Cards fade-in on scroll
- Feature cards scale on hover
- Dashboard widgets stagger-load on page entry
- Alert notifications slide-in from top
- Minimal use of continuous animations (optional: subtle pulse on active alerts)

## Admin Dashboard Specific

**Sidebar:** Dark sidebar (bg-gray-900) with white icons, hover highlights
**Main Content:** Light background (bg-gray-50) with white cards
**Alert Cards:** Color-coded borders (red: critical, orange: warning, yellow: advisory)
**Stats Display:** Large numbers with small labels, icon accompaniment
**Map Mock:** Central focus with overlay of alert markers
**Real-time Updates:** Subtle badge indicators, toast notifications

## Mobile Responsiveness
Stack columns to single column on mobile
Hamburger menu for public site navigation
Collapsible sidebar for dashboard (overlay on mobile)
Touch-friendly button sizes (min 44px height)
Reduce padding on small screens (p-4 instead of p-8)

## Accessibility
High contrast text (WCAG AA compliant)
Icon-text combinations for clarity
Focus states on all interactive elements
Clear hierarchy and readable font sizes