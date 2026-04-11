# Portfolio Website Specification

## Project Overview
- **Name**: TechFolio - Interactive Portfolio
- **Type**: Interactive portfolio with 3D elements and animations
- **Core Functionality**: Showcase skills and projects with immersive animations
- **Target Users**: Potential employers, clients, collaborators viewing portfolio

## Technology Stack
- **Framework**: React 18 + Vite
- **3D**: Three.js via @react-three/fiber and @react-three/drei
- **Animations**: Framer Motion
- **Styling**: CSS Modules with custom properties
- **Icons**: Lucide React

## Visual & Rendering Specification

### Scene Setup (3D Background)
- Floating geometric shapes (icosahedrons, toruses, octahedrons)
- Subtle rotation and floating animations
- Glassmorphism style with transparency
- Ambient lighting with accent spotlights
- Deep dark theme with neon accent colors

### Color Palette
- **Background**: #0a0a0f (near black)
- **Surface**: #12121a (dark card)
- **Primary**: #6366f1 (indigo)
- **Accent**: #22d3ee (cyan)
- **Secondary Accent**: #f472b6 (pink)
- **Text Primary**: #f8fafc
- **Text Secondary**: #94a3b8

### Typography
- **Headings**: "Space Grotesk" (Google Fonts)
- **Body**: "Inter" (Google Fonts)

## Page Sections

### 1. Hero Section
- 3D animated background with floating shapes
- Large animated name with text reveal
- Subtitle with typewriter effect
- CTA buttons with hover animations
- Scroll indicator

### 2. Skills Section
- Grid of skill cards with icons
- Hover: card lifts, glows with primary color
- Categories: Frontend, Backend, Tools, Design
- Progress bars with animated fill
- Staggered entrance animation

### 3. Projects Section
- Masonry-style project cards
- Each card: title, description, tech tags, links
- Hover: image zoom, overlay reveal
- Filter by technology
- Modal/drawer for project details

### 4. About Section
- Personal bio with photo
- Animated stats (years exp, projects, etc.)
- Timeline of career

### 5. Contact Section
- Social links with hover effects
- Simple contact form
- Email link with copy functionality

## Animations Specification

### Framer Motion
- Page transitions: fade + slide
- Scroll-triggered reveals (stagger children)
- Hover micro-interactions on cards/buttons
- Text reveal animations (word by word)
- Number counter animations

### Three.js
- Floating geometric shapes in hero
- Subtle mouse parallax effect
- Morphing wireframe sphere
- Particle field background

## Data Structure (Mock Data)

### Skills
```javascript
{
  name: "React",
  level: 90,
  category: "frontend",
  icon: "Atom"
}
```

### Projects
```javascript
{
  id: 1,
  title: "E-Commerce Platform",
  description: "Full-stack shopping experience",
  tech: ["React", "Node.js", "MongoDB"],
  image: "placeholder",
  liveUrl: "#",
  githubUrl: "#"
}
```

## Interaction Specification

### Navigation
- Fixed navbar with blur backdrop
- Smooth scroll to sections
- Active section highlighting
- Mobile hamburger menu

### Cards
- Hover: scale(1.02), shadow glow
- Click: ripple effect
- Keyboard accessible

## Performance Targets
- 60 FPS animations
- Lazy load project images
- Suspense boundaries for 3D
- Mobile responsive (breakpoints: 640px, 768px, 1024px)

## Acceptance Criteria
1. Hero section loads with 3D animated background
2. Skills section displays categorized skills with progress bars
3. Projects section shows cards with hover effects
4. All animations are smooth (60 FPS)
5. Site is fully responsive
6. No console errors
7. All interactive elements are functional
