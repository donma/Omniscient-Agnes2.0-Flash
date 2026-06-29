# 康護診所 Family Clinic - T014 家族診所網站樣板

## Prompt for AI Regeneration

Build a complete 12-page family clinic website template called "康護診所" (KangHu Family Clinic). This document contains all specifications needed to recreate the site exactly.

---

## Chapter 1: Project Overview

Create a warm, professional family clinic website that conveys trust, care, and medical expertise. The brand is "康護診所" (KangHu Family Clinic), a comprehensive family healthcare provider. The site must feel welcoming to patients of all ages while maintaining professional medical credibility. Target audience: families, individuals seeking primary care, parents looking for pediatricians.

## Chapter 2: Brand Identity

- **Brand Name**: 康護診所 (KangHu Family Clinic)
- **Tagline**: "守護全家人的健康"
- **Brand Personality**: Warm, professional, caring, trustworthy, accessible
- **Visual Metaphor**: Family health shield, heartbeat, caring hands
- **Key Message**: "Your family's health is our priority"

## Chapter 3: Color Palette

- **Primary Background**: `#ffffff` (Pure white - main background)
- **Secondary Background**: `#f5f9fc` (Very light blue - alternate sections)
- **Tertiary Background**: `#e3f2fd` (Light blue - hero accents, highlights)
- **Primary Color**: `#1565c0` (Medical blue - headers, buttons, links)
- **Accent Color**: `#0288d1` (Darker blue - hover states, CTAs)
- **Success**: `#2e7d32` (Green - positive health indicators)
- **Text Primary**: `#263238` (Dark gray - main text)
- **Text Secondary**: `#546e7a` (Medium gray - secondary text)
- **Text Light**: `#78909c` (Light gray - captions, timestamps)
- **Border**: `#e0e0e0` (Light gray borders)
- **Card Background**: `#ffffff` (White with shadows)
- **Highlight**: `#fff9c4` (Yellow tint for important notices)

All text must have minimum WCAG AA contrast ratio of 4.5:1. Dark gray `#263238` on white achieves ~13:1 ratio. Blue `#1565c0` on white achieves ~5.5:1 ratio.

## Chapter 4: Typography

- **Font Family**: 'Noto Sans TC', sans-serif (Google Fonts)
- **Font Weights**: 400 (regular), 500 (medium), 700 (bold)
- **Headings**: Bold (700), color `#1565c0` or `#263238`
- **Body Text**: Regular (400), line-height 1.8 for readability
- **Size Scale**:
  - H1: 2.75rem (44px) on desktop, 2rem on mobile
  - H2: 2rem (32px) on desktop, 1.5rem on mobile
  - H3: 1.375rem (22px)
  - Body: 1rem (16px)
  - Small: 0.875rem (14px)
- **Letter Spacing**: -0.01em for headings, 0.01em for body

## Chapter 5: Layout System

- **Framework**: Bootstrap 5.3 CDN
- **Container**: Max-width 1200px, centered
- **Grid**: 12-column responsive grid
- **Section Padding**: 90px top/bottom on desktop, 50px on mobile
- **Card Padding**: 28px on desktop, 20px on mobile
- **Border Radius**: 12px for cards, 8px for buttons, 6px for inputs
- **Shadows**: Soft shadows `0 2px 12px rgba(0,0,0,0.08)` for cards
- **Special**: Clean, spacious layout with generous whitespace

## Chapter 6: Header & Navigation

- **Layout**: Fixed/sticky top header, white background with subtle bottom border
- **Logo**: "康護診所" text logo in primary blue with medical cross/heartbeat icon
- **Navigation Items** (Traditional Chinese):
  1. 首頁 (Home)
  2. 關於我們 (About)
  3. 科室服務 (Services)
  4. 醫師團隊 (Doctors - serves as portfolio)
  5. 患者回饋 (Reviews)
  6. 常見問題 (FAQ)
  7. 線上掛號 (Booking)
  8. 聯絡我們 (Contact)
- **CTA Button**: "線上掛號" (Book Online) - primary blue background, white text
- **Mobile Menu**: Hamburger icon (三条線) opens right-side drawer
- **Drawer**: Slides from right, semi-transparent overlay, close button (X) top right
- **Header Height**: 80px desktop, 64px mobile

## Chapter 7: Footer Design

- **Layout**: 4-column grid on desktop, stacked on mobile
- **Column 1 - Brand**: Logo, tagline, social media icons
- **Column 2 - 科室服務**: Links to service pages
- **Column 3 - 關於診所**: About, Careers, Blog, Privacy Policy links
- **Column 4 - 聯絡資訊**: Address, phone, email, business hours, emergency line
- **Bottom Bar**: Copyright notice, privacy policy link, terms of service
- **Background**: `#1565c0` (primary blue) or `#263238` (dark)
- **Text Color**: White for primary, `#b0bec5` for secondary

## Chapter 8: Page Structure - All 12 Pages

Each page must include:
1. Consistent header with navigation
2. Unique page content (see below)
3. Consistent footer
4. Back-to-top floating button (bottom-right corner)
5. Mobile-responsive hamburger menu

### Page 1: index.html (首頁)
- Hero section with warm family/doctor image
- Quick stats (Years of service, Patients served, Departments, Satisfaction rate)
- Service categories overview (4-6 cards)
- Featured doctors preview
- Patient testimonials carousel
- Health tips/blog preview
- CTA section for booking appointment

### Page 2: about.html (關於我們)
- Clinic story and history
- Mission and Vision statements
- Core values with icons
- Clinic facilities photos
- Statistics (Years, Doctors, Patients, Departments)
- Certifications and licenses

### Page 3: services.html (科室服務)
- Department/service cards grid (Family Medicine, Pediatrics, Internal Medicine, etc.)
- Each card with icon, description, "Learn More" link
- Service highlights section
- Insurance partners logos
- CTA to book consultation

### Page 4: service-detail.html (科室詳情)
- Single department deep-dive
- Detailed service description
- Conditions treated
- Doctor specialties
- FAQ specific to this department
- Booking CTA

### Page 5: portfolio.html (醫師團隊)
- Doctor profile cards with photos
- Department filtering
- Doctor credentials and specialties
- Education and certifications
- Consultation hours
- Book with this doctor CTA

### Page 6: reviews.html (患者回饋)
- Testimonial cards with patient names (anonymous)
- Star ratings and review text
- Department-specific reviews
- Overall satisfaction metrics
- Response from clinic shown
- Review submission form

### Page 7: faq.html (常見問題)
- FAQ accordion by category (Registration, Insurance, Hours, Services)
- Search functionality
- Most common questions highlighted
- Contact CTA for unanswered questions
- Downloadable patient guide

### Page 8: booking.html (線上掛號)
- Appointment booking form
- Department selection dropdown
- Doctor preference (optional)
- Date and time slot picker
- Patient information fields
- Insurance info field
- Symptom description textarea
- Privacy consent checkbox
- Form validation with visual feedback

### Page 9: process.html (就醫流程)
- Step-by-step就诊 process timeline
- Registration → Triage → Consultation → Treatment → Payment → Pharmacy
- Visual flow diagram
- What to bring checklist
- First visit guide
- Emergency procedures

### Page 10: blog.html (健康文章)
- Health education blog grid
- Category filters (Prevention, Nutrition, Pediatrics, Senior Health)
- Featured article highlight
- Search and sort functionality
- Newsletter signup for health tips

### Page 11: blog-detail.html (文章詳情)
- Full article layout with large hero image
- Author (doctor) bio with photo
- Reading time estimate
- Related articles sidebar
- Share buttons
- Comment section placeholder
- Table of contents navigation

### Page 12: contact.html (聯絡我們)
- Contact form with validation
- Clinic address with embedded map placeholder
- Phone numbers (main, emergency, fax)
- Email addresses (general, appointments)
- Business hours by day
- Parking information
- Public transport directions
- Live chat widget placeholder

## Chapter 9: Image Specifications

- **Source**: Unsplash only (verified working IDs)
- **Format**: JPG for photos
- **Optimization**: Use `?w=1200&q=80` parameters
- **Required Themes**:
  - Medical professionals (doctors, nurses)
  - Clean, modern clinic interiors
  - Happy families/patients
  - Medical equipment (subtle, not intimidating)
  - Nature/healing imagery (plants, sunlight)
  - Children and elderly (family care representation)
- **Image Placement**: Each page must have at least 2-3 strategic images
- **Alt Text**: Descriptive, in Traditional Chinese, includes keywords

Example verified Unsplash images:
- Doctor: `photo-1612349317150-e413f6a5b16d` (doctor portrait)
- Team: `photo-1576091160550-2173dba999ef` (medical team)
- Clinic: `photo-1519494026892-80bbd2d6fd0d` (hospital interior)
- Family: `photo-1609220136736-443140cff617` (family)
- Child: `photo-1485546246426-74dc88dec4d9` (child health)

## Chapter 10: CSS Architecture

- **Main Stylesheet**: `assets/css/style.css`
- **Responsive Styles**: `assets/css/responsive.css`
- **CSS Variables** (Custom Properties):
  ```css
  :root {
      --primary-bg: #ffffff;
      --secondary-bg: #f5f9fc;
      --tertiary-bg: #e3f2fd;
      --primary-color: #1565c0;
      --accent-color: #0288d1;
      --text-primary: #263238;
      --text-secondary: #546e7a;
      --text-light: #78909c;
      --success: #2e7d32;
      --border: #e0e0e0;
      --card-bg: #ffffff;
      --highlight: #fff9c4;
      --font-primary: 'Noto Sans TC', sans-serif;
      --header-height: 80px;
      --section-padding: 90px;
      --border-radius: 12px;
      --shadow: 0 2px 12px rgba(0,0,0,0.08);
  }
  ```
- **Special Effects**:
  - Soft shadows on cards and buttons
  - Smooth transitions (0.3s ease)
  - Hover lift effect on cards
  - Subtle gradient on hero sections
  - Pulse animation on CTA buttons
- **Media Queries**: Breakpoints at 1200px, 992px, 768px, 576px

## Chapter 11: JavaScript Functionality

- **Main Script**: `assets/js/main.js`
- **Features**:
  1. Header scroll effect (add shadow on scroll)
  2. Mobile drawer toggle
  3. Accordion toggle for FAQ
  4. Form validation with real-time feedback
  5. Smooth scroll to sections
  6. Back-to-top button visibility
  7. Image lazy loading
  8. Testimonial carousel/slider
  9. Blog category filter
  10. Date/time picker for booking
- **No external JS libraries** beyond Bootstrap 5 JS bundle

## Chapter 12: SEO Optimization

- **Title Tags**: Unique per page, format "[Page Name] | 康護診所"
- **Meta Description**: 150-160 characters, keyword-rich, in Traditional Chinese
- **Open Graph Tags**: og:title, og:description, og:image, og:url, og:type=website
- **Twitter Cards**: twitter:card=summary_large_image
- **Canonical URLs**: Self-referencing canonical tag
- **Structured Data**: Schema.org JSON-LD MedicalOrganization type on all pages
- **Semantic HTML5**: Proper use of header, nav, main, section, article, footer
- **Heading Hierarchy**: Single H1 per page, logical H2-H6 hierarchy
- **Image Alt Attributes**: Descriptive, keyword-rich alt text
- **Internal Linking**: Cross-link between related pages

## Chapter 13: Schema.org Structured Data

Include JSON-LD structured data on every page:
```json
{
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  "name": "康護診所",
  "url": "https://kanghu-clinic.example.com",
  "logo": "https://kanghu-clinic.example.com/assets/img/logo.png",
  "description": "守護全家人的健康",
  "medicalBusinessType": "Clinic",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "台北市",
    "addressRegion": "台灣",
    "addressCountry": "TW"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+886-2-1234-5678",
    "contactType": "appointment scheduling"
  },
  "openingHours": "Mo-Fr 08:00-20:00, Sa 08:00-17:00"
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
- **Form Labels**: All form fields have associated labels

## Chapter 15: Responsive Design

- **Desktop (>1200px)**: Full layout, 4-column footer, side-by-side content, 3-column service cards
- **Tablet (768px-1200px)**: 2-column grids, adjusted padding, 2-column footer
- **Mobile (<768px)**:
  - Single column layouts
  - Hamburger menu activates
  - Reduced font sizes (H1: 2rem, H2: 1.5rem)
  - Section padding reduced to 50px
  - Cards stack vertically
  - Touch-friendly tap targets (min 44x44px)
  - Simplified navigation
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
- [ ] Medical blue color scheme is consistent throughout

## Chapter 18: File Structure

```
template-014-family-clinic/
├── index.html              (首頁 - Hero with stats)
├── about.html              (關於我們 - Clinic story)
├── services.html           (科室服務 - Service cards)
├── service-detail.html     (科室詳情 - Department deep-dive)
├── portfolio.html          (醫師團隊 - Doctor profiles)
├── reviews.html            (患者回饋 - Testimonials)
├── faq.html                (常見問題 - FAQ accordion)
├── booking.html            (線上掛號 - Appointment form)
├── process.html            (就醫流程 - Visit workflow)
├── blog.html               (健康文章 - Blog grid)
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

1. Use EXACT color codes specified in Chapter 3 - medical blue theme
2. All navigation must be in TRADITIONAL CHINESE (繁體中文)
3. Every page MUST have Schema.org JSON-LD (MedicalOrganization type) and og:description meta tags
4. Images must use verified Unsplash URLs - test each before embedding
5. Mobile drawer must use class names: `.mobile-drawer`, `.drawer-overlay`, `.ham`
6. Contrast ratio must be verified - dark gray `#263238` on white is very safe
7. No external dependencies beyond Bootstrap 5 CDN, Font Awesome 6 CDN, Google Fonts
8. All forms must have proper validation and accessibility attributes
9. Warm, professional, trustworthy tone throughout
10. Rounded corners (12px) for cards and buttons to convey approachability
11. Generous whitespace and clean layout are essential
12. Include soft shadow effects for depth without heaviness
