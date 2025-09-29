# TreeLLM Design Guidelines

## Design Approach
**Reference-Based Approach**: Modern eco-service with clean, minimalist design inspired by contemporary environmental platforms. Focus on trust, accessibility, and "green" user experience.

## Core Design Principles
- **Clean & Airy**: Generous whitespace, uncluttered surfaces, focus on data and map visualization
- **Mobile-First**: Large clickable zones (≥44px), clear empty states, simplified mobile interactions
- **Trust & Clarity**: Color-coded statuses, clear visual hierarchy, transparent data presentation
- **Eco-Focused**: Warm green palette, nature-themed iconography, sustainable design mindset

## Color Palette

### Primary Colors
- **Primary Green**: 151 65% 42% (actions/accents)
- **Forest**: 151 65% 30% (CTA hover/active elements)  
- **Air Blue**: 215 70% 58% (air quality layer/info)

### Status Colors
- **Success**: 151 65% 44%
- **Warning**: 38 89% 55%
- **Danger**: 4 75% 59%

### Neutrals
- **Surface**: 0 0% 100%
- **Gray scale**: 0 0% 6% to 0 0% 97% (900-50 range for text/backgrounds)

## Typography
- **Headings**: Inter/SF Pro/Roboto, weight 700
- **Body**: Inter/Roboto, weights 400-500
- **Contrast**: AA/AAA compliance required
- **Sizes**: H1 32-40px, optimized for mobile readability

## Layout System
**Tailwind spacing units**: Primarily use 2, 4, 8, 12, and 16 for consistent spacing (p-2, h-8, m-4, gap-12, etc.)
- **Border radius**: 12-16px for cards and components
- **Shadows**: Soft 8-16dp depth, subtle elevation

## Component Library

### Navigation
- Desktop: Top navigation with clear sections
- Mobile: Bottom tab navigation (Map/Analysis/Challenges/Chat/Profile)

### Core Components
- **Cards**: Rounded corners (12-16px), subtle shadows, clear content hierarchy
- **Buttons**: Primary (green), Secondary (outline), Ghost (text-only)
- **Status Tags**: Color-coded with icons (green=healthy, yellow=needs attention, red=urgent, blue=info)
- **Form Inputs**: Clean, accessible, proper focus states
- **Map Interface**: Floating filter panels, clear legends, responsive overlays

### Data Display
- **Tables**: Sortable headers, pagination, responsive breakdowns
- **Progress Indicators**: Clear visual feedback for uploads and achievements
- **Modal Windows**: Centered, blurred backgrounds, escape-friendly

## Key UI Patterns

### Map Experience
- **Filters Panel**: Docked right (desktop), collapsible overlay (mobile)
- **Layers**: Trees, problem areas, recommended planting zones, air quality
- **Object Popups**: Photo, status tag, species info, action buttons

### Photo Analysis Flow
1. **Upload**: Drag-and-drop + button, shooting guidelines
2. **Progress**: Skeleton loaders with educational facts
3. **Results**: Species card, health status, confidence percentage, advice section

### Gamification Elements
- **Challenge Cards**: Progress indicators, category filters, clear CTAs
- **Badges**: Achievement displays with unlock conditions
- **Leaderboard**: Tabbed views (monthly/all-time), user rankings

## Empty States & Errors
- **Clear messaging**: 1-2 lines maximum
- **Helpful CTAs**: Direct next actions
- **Consistent iconography**: Simple, linear eco-themed icons
- **Error handling**: Network issues, upload limits, validation feedback

## Images
- **Hero Section**: Medium-sized hero with city/trees background, overlay text with call-to-action buttons
- **Feature Cards**: Small illustrative icons (leaf, shovel, seedling, water drop, shield, map pin)
- **Photo Results**: User-uploaded tree images in analysis cards
- **Profile Avatars**: Circular user photos or default eco-themed placeholders

## Accessibility Requirements
- **Color + Icon**: Status information never relies on color alone
- **Focus States**: Clear keyboard navigation indicators  
- **Touch Targets**: Minimum 44px clickable areas
- **Contrast**: AA/AAA compliance across all text and interactive elements
- **Screen Reader**: Descriptive alt text, proper heading hierarchy

## Mobile Considerations
- **Bottom Navigation**: 5 main sections with clear icons
- **Reduced Panels**: Simplified filter interfaces, drawer-style overlays
- **Touch-Friendly**: Generous spacing, large interactive areas
- **Performance**: Optimized map rendering, progressive image loading