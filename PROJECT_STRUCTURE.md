# PROJECT_STRUCTURE.md
# Bhartiya Sena Seva - Project Structure

## Root Structure
BSS 0.4/
├── frontend/                    # React frontend application
├── fund_research_reports/       # Research data and source documents
├── AGENTS.md                    # AI agent guidelines  
├── PRD_PHASE1.md               # Product requirements Phase 1
├── PRD_PHASE2.md               # Product requirements Phase 2
├── PROJECT_STRUCTURE.md        # This file
├── SYSTEM_DESIGN.md            # System architecture
├── UI_DESIGN_STRUCTURE.md      # Component design system
├── MEMORIES.md                 # Development learnings
└── README.md                   # Project overview

## Frontend Structure
frontend/
├── public/
│   ├── images/                 # Hero and featured images (5 images)
│   └── index.html             
├── src/
│   ├── components/             # React components
│   │   ├── fund/              # Fund-specific components
│   │   │   ├── sections/      # Dynamic section components (6 components)
│   │   │   ├── FundDetailLayout.jsx
│   │   │   ├── SectionNav.jsx
│   │   │   ├── GratitudeSection.jsx
│   │   │   └── ContributeCTA.jsx
│   │   ├── home/              # Home page components  
│   │   ├── ui/                # shadcn/ui components
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   ├── data/                  # Data layer
│   │   ├── funds/             # Fund data modules (JS)
│   │   │   ├── index.js       # Registry
│   │   │   ├── armed-forces-flag-day-fund.js
│   │   │   ├── bharat-ke-veer.js
│   │   │   └── national-defence-fund.js
│   │   ├── impact_stats.json
│   │   └── static_data.json
│   ├── pages/                 # Page components
│   │   ├── HomePage.jsx
│   │   ├── FundDirectoryPage.jsx
│   │   ├── FundDetailPage.jsx
│   │   └── AboutPage.jsx
│   ├── utils/                 # Utility functions
│   │   ├── formatters.js      # Indian number formatting
│   │   └── scrollUtils.js     # Scroll management
│   ├── styles/                # CSS files
│   │   └── pixelPushers.css   # Design system
│   ├── App.js                 # Main app component
│   └── index.js               # Entry point
├── craco.config.js            # CRA configuration
└── package.json               # Dependencies

## Key Technologies
- React 19.0.0
- React Router DOM 7.5.1
- Lucide React 0.507.0 (icons)
- React Markdown 9.0.1
- CRACO 7.1.0

## Data Architecture
- Code-embedded JS modules (not JSON)
- Component registry system
- Dynamic section rendering
- Indian number formatting utilities
