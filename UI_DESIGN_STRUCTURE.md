# UI_DESIGN_STRUCTURE.md
# UI Design Structure - Bhartiya Sena Seva

## Design System Summary

### Color Palette (90/10 Rule - STRICT)
**Primary:**
- --bg-page: #1a1c1b (Black - 90%)
- --bg-card: #302f2c (Dark gray)
- --text-primary: #d9fb06 (Lime green - 10%, CTAs only)
- --text-secondary: #888680 (Gray)

**Secondary:**
- --secondary-olive: #3f4816
- --secondary-yellow: #f8d47a
- --border-medium: #3f4816 (2px minimum)

### Typography
- Headlines: PP Right Grotesk fallback, 900, UPPERCASE
- Body: Inter, 500-600
- Sizes: 4.5rem → 0.75rem (8 levels)

### Components
**Buttons:** Pill-shaped (10rem radius), 44px min height
**Cards:** 12-16px radius, 2px borders, 32-40px padding
**Spacing:** 8px, 20px, 40px, 60px, 80px, 120px

### Responsive Breakpoints
- Mobile: <768px (1 col, dropdown nav)
- Tablet: 768-1199px (2 cols)
- Desktop: 1200px+ (3 cols, sticky nav)

### Component Library
**Section Components:**
- RichTextSection
- FinancialTable
- TimelineSection
- BankAccountsSection
- MediaGallerySection
- SourceListSection

See PRD_PHASE1.md for complete specifications.
