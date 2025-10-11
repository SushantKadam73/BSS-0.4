# MEMORIES.md
# Development Learnings & Important Notes

## Critical Learnings from Development

### 1. Indian Number Formatting (CRITICAL)
- **ALWAYS use lakhs/crores**: 1,72,133 NOT 172,133
- **Preserve decimals**: ₹76.97 Cr NOT ₹77 Cr  
- **Implementation**: Created formatters.js utility
- **Why**: Indian users expect Indian numbering system

### 2. Data Structure Decision
- **Initial**: JSON files (funds.json)
- **Changed to**: JavaScript modules (armed-forces-flag-day-fund.js, etc.)
- **Why**: Code-embedded data, better maintainability, IDE support, Git-friendly
- **Benefit**: Easy to add/modify fund data, no JSON parsing issues

### 3. Bank Data Cleanliness
- **Problem**: IFSC codes had citation brackets [8][12]
- **Solution**: Clean data in JS modules, keep citations as comments
- **Example**: PUNB0308300 not PUNB0308300[8][12]
- **Why**: Copy-to-clipboard features need clean data

### 4. Component Architecture
- **Pattern**: Component Registry System
- **Benefit**: Dynamic section rendering based on section.component
- **Example**: {RichText: RichTextSection, FinancialTable: FinancialTable}
- **Why**: Easy to add new section types without modifying pages

### 5. Mobile Navigation
- **Desktop**: Sticky left sidebar (280px)
- **Mobile**: Dropdown selector at top
- **Breakpoint**: 768px
- **Why**: Better UX on small screens

### 6. Scroll-to-Top Critical
- **Problem**: Scroll position persisted across page changes
- **Solution**: ScrollToTop component in App.js with useLocation hook
- **Implementation**: Runs on every pathname change
- **Why**: Users expect to start at top of new pages

### 7. Import Path Specificity  
- **Problem**: Webpack couldn't find exports
- **Solution**: Use explicit .js extensions in imports
- **Example**: import { ALL_FUNDS } from '../data/funds/index.js'
- **Why**: CRA/Webpack needs explicit extensions for JS modules

### 8. Design System - 90/10 Color Rule
- **Rule**: 90% black/dark, 10% lime green
- **Lime green ONLY on**: Buttons, icons, small highlights
- **Border thickness**: Minimum 2px for visibility
- **Why**: High contrast, professional look, accessibility

### 9. Responsive Grid System
- **Desktop**: 3 columns max (not 4 - too cramped)
- **Tablet**: 2 columns
- **Mobile**: 1 column stacked
- **Why**: Better readability and visual balance

### 10. Footer Visibility Issue
- **Problem**: ar(--text-muted) too dark on black
- **Solution**: Use ar(--text-secondary) instead
- **Added**: "Made with ❤️ from India" in lime green
- **Why**: Better visibility and emotional connection

### 11. Webpack Deprecation Fix
- **Problem**: onBeforeSetupMiddleware and onAfterSetupMiddleware deprecated
- **Solution**: Use setupMiddlewares in craco.config.js
- **Why**: Suppress warnings, future-proof

### 12. Fund Data Accuracy
- **BKV Amount**: ₹76.97 Cr (NOT ₹77 Cr)
- **Source**: Official Twitter October 2024
- **Why**: Accuracy is critical for trust

## User-Centric Insights

### Two Types of Users
1. **Quick Users**: Want donation details fast
   - Solution: High priority sections (Overview, Banking, Beneficiaries)
   - Navigation: Easy access to banking section

2. **Detailed Users**: Want comprehensive information
   - Solution: All 14 sections with full research
   - Navigation: Clear section structure with left nav

### Indian Context Matters
- Indian numbering system required
- Hindi translation in Phase 2
- Cultural imagery (flag, soldiers, families)
- "Made with ❤️ from India" resonates

### Trust is Everything
- No money handling (just information aggregator)
- Link to official portals only
- Clear disclaimers everywhere
- Source verification with quality rating

## Technical Decisions Log

### Why No Database?
- **Phase 1**: 3 funds, static data sufficient
- **Benefit**: Simple deployment, no backend needed
- **Future**: May add backend/CMS in Phase 2

### Why React 19?
- Latest version, performance improvements
- Server Components (future use)
- Better concurrent features

### Why Not TypeScript?
- Faster development in Phase 1
- Can add gradually in Phase 2
- JavaScript modules work well

### Why Inline Styles?
- Full control over design system
- CSS-in-JS pattern
- No CSS conflicts
- Component-scoped styling

### Why CRACO?
- Override CRA config without ejecting
- Webpack customization needed
- Path aliases (@/ for imports)

## Common Pitfalls to Avoid

1. **Don't round numbers**: ₹76.97 ≠ ₹77
2. **Don't use Western numbering**: 1,72,133 ≠ 172,133
3. **Don't forget .js extensions**: Import errors
4. **Don't make lime green backgrounds**: 90/10 rule
5. **Don't use 1px borders**: Too thin, use 2px+
6. **Don't forget scroll-to-top**: Bad UX
7. **Don't skip mobile testing**: 50%+ traffic mobile
8. **Don't hardcode portal URLs**: Use fund.meta.officialUrl
9. **Don't create 4-column grids**: 3 columns max
10. **Don't display [8][12] citations**: Keep in comments only

## What Worked Well

1. ✅ Component registry system - highly extensible
2. ✅ JS modules for data - easy to maintain
3. ✅ Indian formatters utility - reusable everywhere
4. ✅ 2-pane layout - serves both user types
5. ✅ Pixel Pushers design - professional, unique
6. ✅ Copy-to-clipboard - great UX
7. ✅ Lightbox gallery - engaging
8. ✅ ScrollToTop - smooth navigation
9. ✅ Mobile dropdown nav - clean UX
10. ✅ Gratitude section - emotional connection

## For Future Developers

### Starting Development
\\\ash
cd frontend
npm install
npm start  # Dev server on :3000
npm run build  # Production build
\\\

### Adding New Fund
1. Create rontend/src/data/funds/new-fund.js
2. Export NEW_FUND_DATA with same schema
3. Add to index.js ALL_FUNDS array
4. Verify bank details clean (no [8][12])
5. Use Indian number formatting
6. Test on mobile

### Adding New Section Component
1. Create in rontend/src/components/fund/sections/
2. Accept props: {title, icon, data}
3. Add to registry in sections/index.js
4. Use in fund data: component: "YourComponentName"

### Deployment Checklist
- ✅ Build succeeds (npm run build)
- ✅ No console errors
- ✅ All numbers Indian formatted
- ✅ Footer visible
- ✅ Mobile responsive
- ✅ Links work
- ✅ Scroll-to-top works

## Performance Notes

- First load: ~1.5s target
- Lighthouse score: >90 target
- Bundle size: <500KB gzipped
- Code splitting by route
- Lazy load images
- React.lazy for heavy components

## Important Contacts & Resources

- Fund official websites: See fund data modules
- Government press: pib.gov.in
- Parliamentary records: sansad.in
- Audit reports: Fund official websites

---

**Remember**: We're building for India, by India, to serve India's armed forces. Keep it simple, accurate, and respectful.
