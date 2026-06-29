# T019 - 生活居 Lifestyle Living

A warm magazine/lifestyle HTML template for home decor brands. Built with Bootstrap 5, Font Awesome 6, and Google Fonts (Noto Sans TC).

## Design Language

- **Theme**: Warm magazine/lifestyle for home decor brand "生活居"
- **Colors**: Warm white `#fdf8f0`, cream `#f5efe6`, terracotta `#c47a5a`, sage green `#8a9a7b`, warm brown `#6b5b4a`
- **Layout**: Editorial/magazine with asymmetric grids
- **Aesthetic**: Elegant, warm, natural

## Navigation (Traditional Chinese)

| Menu Item | Page |
|---|---|
| 首頁 | index.html |
| 品牌故事 | about.html |
| 商品系列 | services.html |
| 空間靈感 | portfolio.html |
| 選物文章 | blog.html |
| 門市據點 | contact.html |
| 聯絡我們 | contact.html |

CTA Button: 預約諮詢

## Pages Created

- `index.html` - Homepage with editorial hero, feature grid, collection showcase, editorial stories, Instagram gallery
- `about.html` - Brand story with hero, core values, founder quote, timeline
- `services.html` - Product collections with masonry grid and category cards
- `service-detail.html` - Individual product detail page
- `portfolio.html` - Space inspiration gallery with filter buttons
- `blog.html` - Article listing with featured post and newsletter signup

## File Structure

```
template-019-home-decor/
├── index.html
├── about.html
├── services.html
├── service-detail.html
├── portfolio.html
├── blog.html
├── template.json
├── tags.json
├── prompt.md
├── README.md
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   ├── js/
│   │   └── main.js
│   └── img/
│       └── image-sources.md
```

## Features

- Fixed header with scroll effect
- Right-side mobile hamburger drawer
- Asymmetric editorial grid layouts
- Masonry product showcase
- Portfolio gallery with filters
- Blog listing with featured article
- Newsletter subscription form
- Back-to-top button
- Schema.org JSON-LD structured data
- Full SEO meta tags (title, description, Open Graph)
- 4-column footer grid
- Fully responsive (desktop, tablet, mobile)

## Tech Stack

- Bootstrap 5.3.3 (CDN)
- Font Awesome 6.5.1 (CDN)
- Google Fonts: Noto Sans TC
- Vanilla JavaScript (main.js)

## Images

All images are sourced from Unsplash. See `assets/img/image-sources.md` for full attribution.

## Usage

1. Open `index.html` in a browser to preview
2. Customize colors in `assets/css/style.css` CSS variables
3. Replace Unsplash URLs with your own images
4. Update meta tags and schema.org data for SEO
5. Deploy static files to any web server
