# LIFEVERSE — The Interactive Life Skills Ecosystem

*Life is a skill. Master it.* An interactive static web platform for a university Life Skills course. HTML, CSS and vanilla JavaScript only. No backend, no external APIs.

## Run
Double-click `index.html`. No server or build step is needed (scripts are classic scripts, not ES modules). Fonts come from Google Fonts when online and fall back to system fonts offline.

## Structure
```
LIFEVERSE/
  index.html
  css/   main.css (layout, components)   theme.css (visual layer: gradients, spotlight cards, tabs, tour bar)
  js/    i18n.js (EN/AR strings)  icons.js (SVG icon paths)  data.js (skills, crisis scenario)
         bridge.js (School-to-University Bridge: comparison, gap check, growth plan)
         charts.js (skill radar)  app.js (state, storage, quiz, lab, tour, hero canvas)
  assets/ icons/  images/  fonts/
```

## Features
- Skills Hub: 8 skills (including Crisis Management, Stress Management, Social Responsibility, University & Academic Skills) with lesson, scenario question and explanation.
- Lab: Crisis Room (branching, 3 decisions), Time Challenge, Decision Arena (weighted matrix), Calm Breathing.
- Gamification: XP, 7 levels, badges, day streak, daily challenge. Each reward is granted once.
- Progress: stats, per-skill bars and skill radar, all computed from saved activity. Export, import and reset.
- English and Arabic (RTL) switch, search, keyboard focus states, reduced-motion support, guided tour for presentations.

## Data
Progress is saved in the browser (`localStorage`, key `lifeverse.v1`). It is not synchronised between devices. No personal data or passwords are stored.

## Academic alignment
| Skill | Practice | Assessment |
|---|---|---|
| Time Management | Time Challenge | Scenario question + plan score |
| Critical Thinking & Decisions | Decision Arena | Scenario question |
| Communication & Teamwork | Lesson and scenario | Scenario question |
| Stress Management | Calm Breathing | Scenario question |
| Crisis Management | Crisis Room | Scenario question + simulation score |
| Social Responsibility | Lesson and scenario | Scenario question |
| University & Academic Skills | Lesson and scenario | Scenario question |
| Personal Development | Lesson and scenario | Scenario question |

## Limitations
Content is general educational guidance written for this project and is not yet mapped to an official course textbook. There are no cited references yet; they must be added from real sources. One scenario question per skill. Not medical or emergency advice. Not endorsed by any university.


## Suggested demo (5 minutes)
1. Press **Guided tour** and show the four sections. 2. Switch to Arabic. 3. Open Crisis Management and answer the question. 4. Run the Crisis Room. 5. Try the Decision Arena sliders. 6. Show Progress and the radar. 7. Mention the limitations and future work.
