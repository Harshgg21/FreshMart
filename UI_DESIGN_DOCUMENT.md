# FreshMart - UI/UX DESIGN DOCUMENTATION

This document outlines the design variables, visual themes, responsive grid systems, typography, and motion parameters utilized in the FreshMart project.

---

## 🎨 Design Tokens & Custom Variables
All styling definitions are encapsulated inside `css/style.css` using native CSS variables for scalability and performance.

```css
:root {
    --bg-color: #0d1117;                  /* Dark slate navy background */
    --glass-bg: rgba(22, 27, 34, 0.7);    /* Transparent card filling overlay */
    --glass-border: rgba(240, 246, 252, 0.1); /* Subtle glowing borders */
    --text-primary: #f0f6fc;              /* Main readable white */
    --text-secondary: #8b949e;            /* Muted labeling gray */
    
    --primary: #10b981;                   /* Emerald green accent color */
    --primary-glow: rgba(16, 185, 129, 0.35); /* Neon primary glow */
    --primary-hover: #059669;             /* Darker click-state green */
    
    --accent-blue: #3b82f6;               /* Secondary metric info blue */
    --danger: #ef4444;                    /* Out of stock/unpaid alert red */
    --warning: #f59e0b;                   /* Low stock warn orange */
    
    --sidebar-width: 260px;               /* Fixed sidebar sidebar columns width */
    --header-height: 70px;                /* Consistent header bars height */
    --border-radius: 12px;                /* Standardized curved card edges */
}
```

---

## 💎 Visual Themes & Glassmorphism Guidelines

### 1. Panel Glass Overlay Layout
Cards and sidebars utilize transparent fillings combined with backdrop filters to create depth:
```css
background: var(--glass-bg);
backdrop-filter: blur(12px);
border: 1px solid var(--glass-border);
```
This enables gradients in the base body layer to show through, yielding a premium glowing layout.

### 2. Radial Gradient Lighting
To break visual monotony, the body background renders a series of fixed radial gradients that mimic light sources behind the glass cards:
```css
background-image: 
    radial-gradient(at 0% 0%, rgba(16, 185, 129, 0.08) 0px, transparent 50%),
    radial-gradient(at 50% 0%, rgba(59, 130, 246, 0.08) 0px, transparent 50%),
    radial-gradient(at 100% 0%, rgba(139, 92, 246, 0.05) 0px, transparent 50%);
```

---

## 🔤 Typography & Font Hierarchy
- **Primary Font**: `Outfit` (loaded via Google Fonts) is used for all headings and body text. It is a modern, geometric sans-serif that fits a premium dashboard feel.
- **Monospace Font**: The default browser `monospace` font is used inside the **Point-of-Sale Live Receipt** console to align columns and mock a paper receipt.
- **Size Scale**:
  - `h1` (Logo / Login Title): `1.6rem` - `1.8rem` (Extra bold, tracking -0.02em)
  - `h2` (Header Title): `1.4rem`
  - `h3` (Card Header Title): `1.1rem`
  - Body Text: `0.9rem` - `0.95rem`
  - Badges/Subtitles: `0.75rem` - `0.8rem`

---

## 📐 Layout Grids & Responsiveness

### 1. Main Page Wrapper
Utilizes a fixed sidebar layout on large viewports:
- Sidebar is fixed at `260px` width.
- Content area takes remaining page width: `calc(100% - var(--sidebar-width))` with margin-left offset.

### 2. Grid Structuring
CSS Grid handles complex views:
- **Metrics Stats Grid**: `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))` dynamically handles column count depending on width.
- **Dashboard Columns Layout**: Splits analytics and listing widgets into `2fr` and `1fr` columns.
- **POS Billing Screen**: Splits selection cards and receipt calculator into `1.5fr` and `1fr` columns.

### 3. Mobile Viewport Adjustments
On viewports less than or equal to `768px`:
- Sidebar is hidden offscreen (`transform: translateX(-100%)`) and toggles open with a sliding transition when the hamburger button is clicked.
- Content area margins compress to zero.
- Tables receive `overflow-x: auto` wrappers to allow side-scrolling without breaking layouts.
- Primary two-column layouts stack vertically.

---

## 🎬 Motion & Transitions
Transitions use the CSS `cubic-bezier(0.4, 0, 0.2, 1)` easing curve for professional, responsive acceleration:
- **Buttons / Icons**: Shift up slightly (`transform: translateY(-1px)`) and expand box shadows on hover.
- **Toast Notifications**: Animate horizontally using a bouncy overshoot easing: `cubic-bezier(0.68, -0.55, 0.27, 1.55)` for a dynamic, native feel.
- **Charts**: Sales bars grow smoothly on page load using height transitions.
