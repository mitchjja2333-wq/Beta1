# Outcome Simulator Beta 1

An interactive, comic-book-style behavioural simulation designed to help participants explore how their behaviour influences outcomes over time.

## Project Overview

This project creates an engaging, graphic novel-like experience where participants:

- Play as the main character (John) in a workplace scenario
- Experience perspective shifts (becoming Mary and Tom)
- Make behavioural choices that shape the narrative
- Reflect on outcomes and their decisions

## Key Features

- **Interactive Storytelling**: Large illustrations, minimal dialogue, strong pacing
- **Behavioral Choices**: Four meaningful options at key story moments
- **Multi-perspective Narrative**: Experience events from John, Mary, and Tom's viewpoints
- **Reflection & Engagement**: Collect insights and reflections throughout the journey
- **Visual Polish**: Comic-book style with color-coded character perspectives

## Tech Stack

- **React 18** with TypeScript
- **Zustand** for state management
- **CSS** for modern styling with gradients and animations
- **Vite** (optional, for faster builds)

## Project Structure

```
src/
├── components/
│   ├── pages/
│   │   ├── WelcomePage.tsx
│   │   ├── CharactersPage.tsx
│   │   ├── ComicPage.tsx
│   │   ├── DecisionPage.tsx
│   │   ├── PerspectivePage.tsx
│   │   └── FinalPage.tsx
│   ├── PageRenderer.tsx
│   └── Button.tsx
├── store/
│   └── simulationStore.ts
├── styles/
│   ├── global.css
│   ├── App.css
│   ├── components/
│   └── pages/
├── types/
│   └── index.ts
├── App.tsx
└── index.tsx
```

## Story Flow

1. **Welcome**: Introduction & context setting
2. **Characters**: Meet John, Mary, and Tom
3. **Act 1**: First scenario, decision point, and perspective shifts
4. **Act 2**: Three weeks later, second decision point, reflections
5. **Act 3**: Six months later, final decision point and reflections
6. **Final**: Visual summary and participant reflection

## Installation

```bash
npm install
npm start
```

The app will open at `http://localhost:3000`.

## Building

```bash
npm run build
```

## Data Model

Each participant session stores:

- **Choices**: Behavioral selections at each decision point
- **Reflections**: Free-text and multi-select responses from each perspective
- **Session Metadata**: Timestamps, page history, and engagement data

## Next Steps

- [ ] Integrate actual illustration assets
- [ ] Add branching narrative variations
- [ ] Implement data export/analytics
- [ ] Add mobile responsiveness refinements
- [ ] Create admin dashboard for review of responses

## License

TBD
