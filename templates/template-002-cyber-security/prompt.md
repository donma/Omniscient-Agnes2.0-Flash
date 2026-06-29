# ShieldTech - T002 Cyber Security Website Template

## Prompt for AI Regeneration

Build a complete 12-page professional cyber security website template called "盾安科技" (ShieldTech). This document contains all specifications needed to recreate the site exactly.

---

## Chapter 1: Project Overview

Create a high-end cyber security company website with a dark, technical aesthetic. The brand is "盾安科技" (ShieldTech), a professional cybersecurity solutions provider. The site must convey trust, authority, and cutting-edge technology. Target audience: enterprise clients, IT managers, and security officers. The design should feel like a secure command center - clean, data-driven, and professional.

## Chapter 2: Brand Identity

- **Brand Name**: 盾安科技 (ShieldTech)
- **Tagline**: "全方位企業資安防護專家"
- **Brand Personality**: Professional, trustworthy, innovative, secure
- **Visual Metaphor**: Digital fortress, shield, network protection
- **Key Message**: "Your digital security is our mission"

## Chapter 3: Color Palette

- **Primary Background**: `#0a1628` (Deep navy - main background)
- **Secondary Background**: `#0f2140` (Dark blue - cards, sections)
- **Accent Color 1**: `#00a8ff` (Electric blue - primary buttons, links)
- **Accent Color 2**: `#00e5ff` (Cyan - highlights, icons, badges)
- **Text Primary**: `#ffffff` (White - main text on dark backgrounds)
- **Text Secondary**: `#b0bec5` (Light gray - secondary text)
- **Text Dark**: `#263238` (Dark text on light backgrounds)
- **Success**: `#00c853` (Green - positive indicators)
- **Warning**: `#ff9800` (Orange - alerts)
- **Danger**: `#ff1744` (Red - threats, errors)
- **Border/Subtle**: `rgba(0, 168, 255, 0.2)` (Blue tint borders)

All text must have minimum WCAG AA contrast ratio of 4.5:1 against background. White text on `#0a1628` achieves ~15:1 ratio. Cyan `#00e5ff` on navy `#0a1628` achieves ~8:1 ratio.

## Chapter 4: Typography

- **Font Family**: 'Noto Sans TC', sans-serif (Google Fonts)
- **Font Weights**: 300 (light), 400 (regular), 500 (medium), 700 (bold), 900 (extra bold)
- **Headings**: Bold (700), uppercase for H1/H2 section titles
- **Body Text**: Regular (400), line-height 1.7 for readability
- **Size Scale**:
  - H1: 3rem (48px) on desktop, 2rem on mobile
  - H2: 2.25rem (36px) on desktop, 1.75rem on mobile
  - H3: 1.5rem (24px)
  - Body: 1rem (16px)
  - Small: 0.875rem (14px)
- **Letter Spacing**: -0.02em for headings, 0.02em for body

## Chapter 5: Layout System

- **Framework**: Bootstrap 5.3 CDN
- **Container**: Max-width 1200px, centered
- **Grid**: 12-column responsive grid
- **Section Padding**: 100px top/bottom on desktop, 60px on mobile
- **Card Padding**: 30px on desktop, 20px on mobile
- **Border Radius**: 0px for cards (sharp corners for tech feel), 4px for inputs
- **Special**: Use clip-path polygons for some card shapes to create angular, futuristic look

## Chapter 6: Header & Navigation

- **Layout**: Fixed/sticky top header, transparent initially, solid on scroll
- **Logo**: "盾安科技" text logo in white with cyan accent dot or shield icon
- **Navigation Items** (Traditional Chinese):
  1. 首頁 (Home)
  2. 關於我們 (About)
  3. 服務項目 (Services)
  4. 解決方案 (Portfolio/Cases)
  5. 客戶評價 (Reviews)
  6. 常見問題 (FAQ)
  7. 預約諮詢 (Booking)
  8. 聯絡我們 (Contact)
- **CTA Button**: "免費資安檢測" (Free Security Check) - cyan background, navy text
- **Mobile Menu**: Hamburger icon (三条線) opens right-side drawer
- **Drawer**: Slides from right, overlay background, close button (X) top right
- **Header Height**: 80px desktop, 64px mobile

## Chapter 7: Footer Design

- **Layout**: 4-column grid on desktop, stacked on mobile
- **Column 1 - Brand**: Logo, tagline, social media icons (Facebook, LinkedIn, Twitter)
- **Column 2 - Services**: Links to service pages
- **Column 3 - Company**: About, Careers, Blog links
- **Column 4 - Contact**: Address, phone, email, business hours
- **Bottom Bar**: Copyright notice, privacy policy link, terms of service
- **Background**: `#0a1628` with subtle grid pattern overlay
- **Text Color**: `#b0bec5` secondary, white for links

## Chapter 8: Page Structure - All 12 Pages

Each page must include:
1. Consistent header with navigation
2. Unique page content (see below)
3. Consistent footer
4. Back-to-top floating button (bottom-right corner)
5. Mobile-responsive hamburger menu

### Page 1: index.html (首頁)
- Hero section with data dashboard aesthetic
- Animated stat counters (Threats blocked: 10M+, Clients: 500+, Uptime: 99.99%)
- Bento grid of security solutions
- Trust logos/carousel of client companies
- CTA section with gradient background
- Latest security insights preview

### Page 2: about.html (關於我們)
- Company story with timeline
- Mission and Vision statements
- Team member cards with photos
- Certifications and awards display
- Company statistics

### Page 3: services.html (服務項目)
- Solutions grid with icons
- Service category cards
- Threat types overview
- Feature comparison table
- CTA to book consultation

### Page 4: service-detail.html (服務詳情)
- Single solution deep-dive
- Feature list with checkmarks
- Implementation screenshots/mockups
- Pricing tiers
- FAQ specific to this service
- Related services links

### Page 5: portfolio.html (解決方案)
- Case study cards with before/after metrics
- Industry verticals (Finance, Healthcare, Government, Retail)
- Success stories with client quotes
- Downloadable whitepapers
- Results dashboard visuals

### Page 6: reviews.html (客戶評價)
- Testimonial cards with star ratings
- Client company logos
- Video testimonial placeholders
- Rating breakdown charts
- Trust badges and certifications

### Page 7: faq.html (常見問題)
- Accordion-style FAQ categories
- Security basics, services, pricing, compliance
- Search functionality
- Contact CTA for unanswered questions
- Downloadable security checklist

### Page 8: booking.html (預約諮詢)
- Demo request form
- Service selection dropdown
- Date/time picker
- Company info fields
- Privacy consent checkbox
- Form validation with visual feedback

### Page 9: process.html (合作流程)
- Security audit process timeline
- Step-by-step workflow visualization
- Timeline with milestone markers
- What to expect section
- Preparation checklist for clients

### Page 10: blog.html (資安知識)
- Security insights blog grid
- Category filters
- Featured article highlight
- Search and sort functionality
- Newsletter signup

### Page 11: blog-detail.html (文章詳情)
- Full article layout
- Author bio with photo
- Related articles sidebar
- Share buttons
- Comment section placeholder
- Table of contents navigation

### Page 12: contact.html (聯絡我們)
- Contact form with validation
- Office locations with embedded maps
- Phone, email, social media links
- Business hours
- Live chat widget placeholder
- Emergency contact for security incidents

## Chapter 9: Image Specifications

- **Source**: Unsplash only (verified working IDs)
- **Format**: JPG for photos, PNG for graphics with transparency
- **Optimization**: Use `?w=1200&q=80` parameters
- **Required Themes**:
  - Cybersecurity/tech imagery
  - Network diagrams, data visualization
  - Professional team photos
  - Abstract tech backgrounds
  - Server rooms, data centers
  - Shield/lock/security icons
- **Image Placement**: Each page must have at least 2-3 strategic images
- **Alt Text**: Descriptive, in Traditional Chinese, includes keywords

Example verified Unsplash images:
- Tech/cyber: `photo-1550751827-4bd374c3f58b` (cybersecurity)
- Data: `photo-1551288049-bebda4e38f71` (data analytics)
- Team: `photo-1521737711664-0a914affe687` (tech team)
- Abstract: `photo-1451187580459-43490279c0fa` (network)

## Chapter 10: CSS Architecture

- **Main Stylesheet**: `assets/css/style.css`
- **Responsive Styles**: `assets/css/responsive.css`
- **CSS Variables** (Custom Properties):
  ```css
  :root {
      --primary-bg: #0a1628;
      --secondary-bg: #0f2140;
      --accent-blue: #00a8ff;
      --accent-cyan: #00e5ff;
      --text-white: #ffffff;
      --text-gray: #b0bec5;
      --success: #00c853;
      --warning: #ff9800;
      --danger: #ff1744;
      --font-primary: 'Noto Sans TC', sans-serif;
      --header-height: 80px;
      --section-padding: 100px;
  }
  ```
- **Special Effects**:
  - Subtle grid pattern overlay on dark backgrounds
  - Glowing effects on buttons and cards (box-shadow with cyan/blue)
  - Smooth transitions (0.3s ease)
  - Hover animations on cards (lift + shadow)
  - Counter animation for statistics
- **Media Queries**: Breakpoints at 1200px, 992px, 768px, 576px

## Chapter 11: JavaScript Functionality

- **Main Script**: `assets/js/main.js`
- **Features**:
  1. Header scroll effect (transparent to solid)
  2. Mobile drawer toggle
  3. Counter animation for statistics
  4. Accordion toggle for FAQ
  5. Form validation
  6. Smooth scroll to sections
  7. Back-to-top button visibility
  8. Image lazy loading
  9. Testimonial carousel/slider
  10. Blog category filter
- **No external JS libraries** beyond Bootstrap 5 JS bundle

## Chapter 12: SEO Optimization

- **Title Tags**: Unique per page, format "[Page Name] | 盾安科技 ShieldTech"
- **Meta Description**: 150-160 characters, keyword-rich, in Traditional Chinese
- **Open Graph Tags**: og:title, og:description, og:image, og:url, og:type=website
- **Twitter Cards**: twitter:card=summary_large_image
- **Canonical URLs**: Self-referencing canonical tag
- **Structured Data**: Schema.org JSON-LD Organization type on all pages
- **Semantic HTML5**: Proper use of header, nav, main, section, article, footer
- **Heading Hierarchy**: Single H1 per page, logical H2-H6 hierarchy
- **Image Alt Attributes**: Descriptive, keyword-rich alt text
- **Internal Linking**: Cross-link between related pages

## Chapter 13: Schema.org Structured Data

Include JSON-LD structured data on every page:
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "盾安科技 ShieldTech",
  "url": "https://shieldtech.example.com",
  "logo": "https://shieldtech.example.com/assets/img/logo.png",
  "description": "全方位企業資安防護專家",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "台北市",
    "addressCountry": "TW"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+886-2-1234-5678",
    "contactType": "customer service"
  }
}
```

## Chapter 14: Accessibility (a11y)

- **WCAG 2.1 AA Compliance**: Minimum standard
- **Color Contrast**: All text meets 4.5:1 ratio (normal text), 3:1 (large text)
- **Keyboard Navigation**: All interactive elements focusable
- **ARIA Labels**: On hamburger menu, drawer, form fields
- **Focus Indicators**: Visible focus rings on all interactive elements
- **Screen Reader Support**: Semantic HTML, proper heading order
- **Reduced Motion**: Respect prefers-reduced-motion media query
- **Language Attribute**: `<html lang="zh-TW">`

## Chapter 15: Responsive Design

- **Desktop (>1200px)**: Full layout, 4-column footer, side-by-side content
- **Tablet (768px-1200px)**: 2-column grids, adjusted padding
- **Mobile (<768px)**:
  - Single column layouts
  - Hamburger menu activates
  - Reduced font sizes (H1: 2rem, H2: 1.75rem)
  - Section padding reduced to 60px
  - Cards stack vertically
  - Touch-friendly tap targets (min 44x44px)
- **Testing**: Must work on iOS Safari, Chrome Android, Firefox Mobile

## Chapter 16: Performance Optimization

- **Image Optimization**: Use WebP format with JPG fallback, lazy loading
- **CSS Minification**: External stylesheets should be optimized
- **JavaScript Defer**: Non-critical JS loaded defer
- **Font Loading**: Google Fonts with display=swap
- **CDN Resources**: Bootstrap, Font Awesome via CDN
- **No Render-Blocking**: Inline critical CSS if needed
- **Target**: Lighthouse score 90+ on all metrics

## Chapter 17: Quality Assurance Checklist

Before delivery, verify:
- [ ] All 12 HTML pages exist and are accessible
- [ ] All images load correctly (no 404 errors)
- [ ] Text is readable on all backgrounds (contrast checked)
- [ ] Mobile menu opens/closes properly
- [ ] Forms validate correctly
- [ ] All links work (internal and external)
- [ ] Schema.org JSON-LD present on every page
- [ ] Open Graph meta tags present on every page
- [ ] Footer displays correctly on all pages
- [ ] Back-to-top button functions
- [ ] No console errors in browser DevTools
- [ ] Page loads in under 3 seconds (tested with Lighthouse)
- [ ] Traditional Chinese text renders correctly (no mojibake)
- [ ] All CSS classes are consistent and documented

## Chapter 18: File Structure

```
template-002-cyber-security/
├── index.html              (首頁 - Dashboard hero)
├── about.html              (關於我們 - Company story)
├── services.html           (服務項目 - Solutions grid)
├── service-detail.html     (服務詳情 - Single solution)
├── portfolio.html          (解決方案 - Case studies)
├── reviews.html            (客戶評價 - Testimonials)
├── faq.html                (常見問題 - FAQ accordion)
├── booking.html            (預約諮詢 - Demo request form)
├── process.html            (合作流程 - Timeline)
├── blog.html               (資安知識 - Blog grid)
├── blog-detail.html        (文章詳情 - Full article)
├── contact.html            (聯絡我們 - Contact form)
├── assets/
│   ├── css/
│   │   ├── style.css       (Main stylesheet)
│   │   └── responsive.css  (Mobile/tablet styles)
│   ├── js/
│   │   └── main.js         (All JavaScript)
│   └── img/
│       └── image-sources.md (Image credits)
├── prompt.md               (This file)
├── README.md               (Template overview)
├── template.json           (Metadata in JSON)
└── tags.json               (Category tags)
```

---

**IMPORTANT NOTES FOR AI REGENERATION:**

1. Use EXACT color codes specified in Chapter 3 - no variations
2. All navigation must be in TRADITIONAL CHINESE (繁體中文)
3. Every page MUST have Schema.org JSON-LD and og:description meta tags
4. Images must use verified Unsplash URLs - test each before embedding
5. Mobile drawer must use class names: `.mobile-drawer`, `.drawer-overlay`, `.ham`
6. Contrast ratio must be verified - white text on navy background is safe
7. No external dependencies beyond Bootstrap 5 CDN, Font Awesome 6 CDN, Google Fonts
8. All forms must have proper validation and accessibility attributes
9. The sharp, angular design aesthetic is crucial - avoid rounded corners on cards
10. Include subtle glow/shadow effects on interactive elements for premium feel
