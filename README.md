# Dictionary Web App - Final Project (20 points)

A fully-featured dictionary web application built with React, featuring dark/light mode, font switching, responsive design, and audio pronunciation.

## Features Implemented ✅

### 1. Dark/Light Mode (3 points) ✅
- Theme toggle switch in the header
- Smooth transitions between themes
- Persistent styling across all components

### 2. Font Switching (3 points) ✅
- Three font options: Sans Serif (Inter), Serif (Lora), Mono (Inconsolata)
- Dropdown menu for font selection
- Applied globally across the entire app

### 3. Responsive Design (4 points) ✅
- Mobile-first approach
- Breakpoints for tablets (768px) and mobile (480px)
- Adapts layout and font sizes for different screen sizes

### 4. API Integration (5 points) ✅
- Dictionary API: `https://api.dictionaryapi.dev/api/v2/entries/en/{word}`
- Displays word definitions, phonetics, meanings, examples
- Shows synonyms with clickable links
- Error handling for words not found
- Source URLs with external link icons

### 5. Audio Pronunciation (3 points) ✅
- Play button for word pronunciation
- Automatically finds available audio from API response
- Smooth playback using HTML5 Audio API

### 6. Additional Features - Animations (2 points) ✅
- Smooth page transitions using Motion (Framer Motion)
- Fade-in animations for search results
- Staggered animations for meaning sections
- Dropdown menu animations

## How to Run

```bash
# Install dependencies (if not already installed)
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Technologies Used

- React 19.2.0
- Vite 7.2.2
- Motion (Framer Motion) 12.23.24 - for animations
- React Hook Form 7.66.1 - for form handling
- Zod 4.1.12 - for form validation

## API Reference

Dictionary API: https://api.dictionaryapi.dev/api/v2/entries/en/{word}

Example: https://api.dictionaryapi.dev/api/v2/entries/en/chess

## Design Reference

Figma Design: https://www.figma.com/design/V5gicEduHg9Q7zr5U94Cym/dictionary-web-app?node-id=0-165&m=dev

## Project Structure

```
lec15/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── index.css        # Global styles and theme variables
│   └── main.jsx         # Entry point
├── index.html           # HTML template with Google Fonts
└── package.json         # Dependencies
```

## Scoring Breakdown

- [x] Dark/Light Mode - 3 points
- [x] Font Change - 3 points
- [x] Responsive Design - 4 points
- [x] API Integration & Display - 5 points
- [x] Audio Playback - 3 points
- [x] Additional Feature (Animations) - 2 points

**Total: 20/20 points**
# lec15 
