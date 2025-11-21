# Design Guidelines: Dr Abdul PHS LLC Admin Dashboard

## Design Approach

**Selected Approach:** Design System (Material Design + Linear-inspired aesthetics)

**Rationale:** Admin dashboards prioritize efficiency, data clarity, and consistent patterns. We'll combine Material Design's robust component library with Linear's modern, clean aesthetic for a professional, functional interface.

**Key Principles:**
- Data clarity over visual flourish
- Consistent, predictable interactions
- Efficient workflows and navigation
- Professional polish without distraction

---

## Core Design Elements

### A. Typography

**Font System:**
- Primary: Inter (via Google Fonts CDN)
- Monospace: JetBrains Mono (for data/codes)

**Hierarchy:**
- Page Titles: text-2xl, font-semibold
- Section Headers: text-lg, font-medium
- Card Titles: text-base, font-medium
- Body Text: text-sm, font-normal
- Captions/Meta: text-xs, font-normal
- Data Tables: text-sm, font-normal

### B. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8 consistently
- Component padding: p-4 or p-6
- Section spacing: space-y-6 or space-y-8
- Card padding: p-6
- Form field spacing: space-y-4
- Grid gaps: gap-4 or gap-6

**Container Strategy:**
- Full viewport height layout with sidebar
- Sidebar: Fixed width 256px (w-64), full height
- Main content: Remaining width with max-w-7xl container, px-6 py-8

### C. Component Library

**Navigation:**
- Sidebar Navigation: Fixed left sidebar with logo at top, navigation items with icons (Heroicons), active state indicators, section groupings
- Top Bar: Right-aligned user profile dropdown, notifications icon, search bar (select pages)

**Dashboard Overview:**
- Stat Cards: 4-column grid (grid-cols-4) showing key metrics with icon, number, label, and trend indicator
- Charts Section: 2-column grid with revenue/sales charts using a charting library (Chart.js)
- Recent Activity: Single-column table showing latest orders/actions

**Data Tables:**
- Full-width responsive tables with header row, sortable columns, row hover states
- Pagination controls at bottom
- Action buttons (Edit/Delete) in final column
- Search/filter bar above table
- Rows per page selector

**Forms:**
- Two-column layout (grid-cols-2) for input fields where appropriate
- Single column for text areas and complex inputs
- Field groups with labels (text-sm, font-medium, mb-2)
- Input styling: border, rounded-lg, px-4, py-2
- Required field indicators
- Form actions: Right-aligned button group (Cancel + Save)

**Cards:**
- Rounded corners (rounded-lg)
- Subtle border treatment
- Consistent padding (p-6)
- Header with title and optional action button
- Body with structured content

**Buttons:**
- Primary: Filled style, rounded-lg, px-4, py-2
- Secondary: Outlined style
- Danger: For delete actions
- Icon buttons: Square, p-2, for table actions
- Sizes: Small (text-sm, px-3, py-1.5), Default (px-4, py-2), Large (px-6, py-3)

**Modals/Overlays:**
- Centered modal with backdrop blur
- Modal width: max-w-2xl for forms, max-w-md for confirmations
- Header with title and close button
- Footer with action buttons (right-aligned)

**Icons:**
- Heroicons (outline for navigation, solid for filled states)
- Consistent sizing: h-5 w-5 for navigation, h-4 w-4 for inline icons

### D. Animations

**Minimal Motion:**
- Hover states: Simple opacity or border changes (no transitions needed)
- Page transitions: None
- Loading states: Simple spinner component
- Modal entry: No animation, instant display with backdrop

---

## Page-Specific Layouts

**Dashboard Overview:**
- Top: 4 stat cards in grid-cols-4
- Middle: 2-column grid with charts (grid-cols-2, gap-6)
- Bottom: Recent activity table, full width

**Product Management:**
- Top: Page title + "Add Product" button (right-aligned)
- Search/filter bar
- Product grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for card view OR full-width table view with toggle
- Each product card: Image, title, category, price, stock status, actions

**User Management:**
- Full-width data table with columns: Name, Email, Role, Join Date, Status, Actions
- Search bar and filter dropdowns above table
- "Add User" button (top-right)

**Content Management:**
- Tabbed interface for different content types (Company Profile, Team Members, Mission/Vision)
- Rich text editor for content editing
- Image upload zones for team photos
- Preview mode toggle

**Order Management:**
- Full-width table with: Order ID, Customer, Products, Total, Status, Date, Actions
- Status filters (All, Pending, Completed, Cancelled)
- Order detail modal with complete order information

**Settings:**
- Sidebar navigation for settings sections
- Form-based layout with section cards
- Save button fixed at bottom or per-section

---

## Images

**Required Images:**
1. **Company Logo** (Sidebar top): Use provided logo, max height h-12
2. **Product Images** (Product cards/tables): Square thumbnails, rounded-md, h-16 w-16 or h-20 w-20
3. **Team Member Photos** (Content management): Circular avatars, h-24 w-24 or h-32 w-32
4. **User Avatars** (Top bar, user management): Circular, h-8 w-8 (navbar) or h-10 w-10 (tables)
5. **Empty States**: Simple illustrations or icons for empty tables/lists

**No hero images needed** - This is an admin dashboard focused on functionality.

---

## Accessibility & Quality

- Consistent focus states on all interactive elements
- Proper label associations for form inputs
- Table headers with proper scope attributes
- Semantic HTML throughout
- Keyboard navigation support for all features
- Clear error states and validation messages