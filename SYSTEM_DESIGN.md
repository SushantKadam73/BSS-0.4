# SYSTEM_DESIGN.md
# System Architecture - Bhartiya Sena Seva

## Architecture Overview
**Type:** Static React SPA (Single Page Application)
**Deployment:** Vercel / Heroku / Linux + Nginx
**Data:** Code-embedded JavaScript modules (no database)

## Data Flow
\\\
User Request → React Router → Page Component → Fund Data (JS module) → Component Registry → Section Components → Rendered UI
\\\

## Component Architecture
**Registry Pattern:**
- Fund data specifies: {component: "RichText", data: {...}}
- Registry maps: {RichText: RichTextSection}
- Dynamic rendering: SECTION_COMPONENTS[component]

## Data Layer
**Source:** rontend/src/data/funds/
**Format:** ES6 modules exporting const objects
**Schema:** See PRD_PHASE1.md Section 3.1

## Key Technical Decisions
1. No database (Phase 1) - Static data sufficient for 3 funds
2. JS modules over JSON - Better maintainability
3. Component registry - Extensibility
4. Indian formatters - Utility functions
5. Route-based code splitting - Performance

## Future Backend (Phase 2)
- Node.js + Express for API
- Endpoints: /api/funds, /api/search, /api/newsletter
- Optional CMS integration (Strapi/Contentful)

See PRD files for complete architecture details.
