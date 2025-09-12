# MyDummyAPI Design Guidelines

## Design Approach
**System-Based Approach**: Following modern developer tool conventions with dark-first design system, inspired by GitHub, VS Code, and other developer-focused platforms.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary** (default theme):
- Background: 12 8% 8% (deep charcoal)
- Surface: 12 8% 12% (elevated surfaces)
- Text Primary: 0 0% 95% (near white)
- Text Secondary: 0 0% 70% (muted text)
- Brand Primary: 210 100% 60% (bright blue)
- Brand Secondary: 210 50% 45% (darker blue)
- Success: 142 76% 36% (green for API success)
- Border: 0 0% 20% (subtle borders)

**Light Mode** (secondary theme):
- Background: 0 0% 98% (off-white)
- Surface: 0 0% 100% (pure white)
- Text Primary: 0 0% 10% (near black)
- Brand colors remain consistent

### B. Typography
- Primary: Inter (Google Fonts) - clean, developer-friendly
- Monospace: 'Fira Code' or 'JetBrains Mono' for code blocks
- Scale: text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl

### C. Layout System
**Spacing Units**: Consistent use of Tailwind units 2, 4, 8, 12, 16
- Container: `w-10.5/12 mx-auto` as specified
- Section padding: `py-16` for major sections, `py-8` for subsections
- Component spacing: `gap-4` for tight groupings, `gap-8` for section spacing

### D. Component Library

**Navigation**: 
- Fixed dark navbar with MyDummyAPI logo
- Clean link styling with hover states
- Mobile hamburger menu

**Hero Section**:
- Split layout: content left, API illustration right
- No large hero image - focus on code demonstration
- Interactive Quick Start code block with syntax highlighting
- Prominent "Run Script" button with real console output

**Code Components**:
- Dark syntax-highlighted code blocks
- Copy-to-clipboard functionality
- Console output with realistic JSON formatting
- Tabbed interface for different endpoints

**Cards & Resources**:
- Subtle border cards with hover elevation
- Resource cards showing endpoint structure
- HTTP method badges (GET/POST/PUT/DELETE) with color coding

**Buttons**:
- Primary: Solid blue buttons for main actions
- Secondary: Outline buttons with blur backgrounds when over images
- No custom hover states (let Button component handle)

### E. Content Sections
1. **Hero**: Quick start demonstration with live code
2. **Resources**: Grid of available API endpoints (/users, /posts, etc.)
3. **Routes**: Comprehensive HTTP methods documentation
4. **Support**: Community and donation options

**No animations** - Focus on clean, fast, developer-focused experience.

### Images
**API Illustration**: Modern, minimal illustration in hero section showing API connections/data flow. Should be SVG-based, monochromatic with brand blue accents. No large hero background image - keep focus on functionality and code examples.

This design prioritizes developer experience with clear hierarchy, excellent readability, and intuitive navigation while maintaining the specified dark theme and layout constraints.