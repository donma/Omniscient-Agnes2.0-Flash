document.addEventListener('DOMContentLoaded', function() {
  let allTemplates = [];
  let filteredTemplates = [];

  // Load templates
  function loadTemplates() {
    if (typeof TEMPLATES_DATA !== 'undefined') {
      allTemplates = [...TEMPLATES_DATA];
    } else {
      allTemplates = [
        {
          id: "template-001", slug: "luxury-bar", name: "Luxury Bar",
          description: "適合酒吧、餐酒館與夜間活動品牌的黑金沉浸式網站。",
          industry: "酒吧", industryCategory: "餐飲甜點", colorTheme: "黑金低光源",
          backgroundMode: "dark", layoutType: "大圖沉浸式 Hero",
          previewImage: "assets/img/previews/template-001.jpg",
          demoUrl: "templates/template-001-luxury-bar/index.html",
          hasZip: false, pageCount: 12, imageRich: true,
          tags: ["餐飲甜點", "酒吧", "深色底", "黑金色"]
        },
        {
          id: "template-006", slug: "ai-saas", name: "AI SaaS",
          description: "適合 AI 新創與軟體服務的深色科技漸層 Bento 風格網站。",
          industry: "AI 軟體", industryCategory: "科技商務", colorTheme: "深色科技漸層",
          backgroundMode: "dark", layoutType: "Bento Grid 現代資訊版",
          previewImage: "assets/img/previews/template-006.jpg",
          demoUrl: "templates/template-006-ai-saas/index.html",
          hasZip: false, pageCount: 12, imageRich: true,
          tags: ["科技商務", "AI", "深色底", "科技漸層"]
        },
        {
          id: "template-013", slug: "beauty-studio", name: "Beauty Studio",
          description: "適合美妝美業的奶茶色柔和高信任感網站。",
          industry: "美妝", industryCategory: "美妝美業", colorTheme: "奶茶色柔和",
          backgroundMode: "light", layoutType: "左右分割 Split Layout",
          previewImage: "assets/img/previews/template-013.jpg",
          demoUrl: "templates/template-013-beauty-studio/index.html",
          hasZip: false, pageCount: 12, imageRich: true,
          tags: ["美妝美業", "美容院", "淺色底", "奶茶色"]
        }
      ];
    }
    renderTemplates(allTemplates);
    updateStats();
  }

  function getTemplateTags(template) {
    if (Array.isArray(template.tags)) {
      return template.tags;
    }
    if (template.tags && typeof template.tags === 'object') {
      return Object.values(template.tags).flat().filter(Boolean);
    }
    return [];
  }

  function renderTemplates(templates) {
    const grid = document.getElementById('templateGrid');
    if (!grid) return;

    if (templates.length === 0) {
      grid.innerHTML = '<div class="empty-state"><p>找不到符合條件的樣板，請嘗試其他篩選條件。</p></div>';
      return;
    }

    grid.innerHTML = templates.map(t => {
      const tags = getTemplateTags(t);
      const modeClass = t.backgroundMode === 'dark' ? 'dark-mode' : 'light-mode';
      const modeText = t.backgroundMode === 'dark' ? '深色底' : '淺色底';
      const zipBtn = t.hasZip
        ? `<a href="${t.zipUrl || '#'}" class="btn-preview" download>ZIP 下載</a>`
        : `<span class="btn-disabled">ZIP 待打包</span>`;

      return `
        <div class="template-card" data-id="${t.id}" onclick="window.location.href='template-detail.html?id=${t.id}'">
          <img class="card-preview" src="${t.previewImage || 'assets/img/previews/placeholder.jpg'}" alt="${t.name} 預覽圖" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 250%22><rect fill=%22%23141414%22 width=%22400%22 height=%22250%22/><text fill=%22%23c9a84c%22 font-size=%2216%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22>${encodeURIComponent(t.name)}</text></svg>'">
          <div class="card-body">
            <div class="card-id">${t.id.toUpperCase()}</div>
            <div class="card-name">${t.name}</div>
            <div class="card-desc">${t.description || ''}</div>
            <div class="card-badges">
              <span class="badge badge-pages">${t.pageCount || 12} Pages</span>
              <span class="badge badge-prompts">含 Prompt</span>
              ${t.imageRich ? '<span class="badge badge-images">圖片豐富</span>' : ''}
              <span class="badge badge-zip">待打包</span>
            </div>
            <div class="card-meta">
              <span class="card-tag ${modeClass}">${modeText}</span>
              <span class="card-tag">${t.industryCategory || ''}</span>
              <span class="card-tag">${t.layoutType || ''}</span>
            </div>
            <div class="card-actions" onclick="event.stopPropagation()">
              <a href="${t.demoUrl || '#'}" class="btn-preview" target="_blank" rel="noopener">預覽網站</a>
              <a href="template-detail.html?id=${t.id}" class="btn-detail">查看詳情</a>
              ${zipBtn}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function updateStats() {
    const total = allTemplates.length;
    const dark = allTemplates.filter(t => t.backgroundMode === 'dark').length;
    const light = allTemplates.filter(t => t.backgroundMode === 'light').length;
    const pages = total * 12;

    document.getElementById('statTotal').textContent = total;
    document.getElementById('statDark').textContent = dark;
    document.getElementById('statLight').textContent = light;
    document.getElementById('statPages').textContent = pages;
  }

  // Filter functions
  function applyFilters() {
    const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
    const industryFilter = [];
    const modeFilter = [];
    const layoutFilter = [];

    document.querySelectorAll('.ind-filter').forEach(cb => {
      if (cb.checked) industryFilter.push(cb.value);
    });
    document.querySelectorAll('.mode-filter').forEach(cb => {
      if (cb.checked) modeFilter.push(cb.value);
    });
    document.querySelectorAll('.layout-filter').forEach(cb => {
      if (cb.checked) layoutFilter.push(cb.value);
    });

    // Top filter buttons for mode
    const topModeBtns = document.querySelectorAll('.filters-row .filter-group:first-child .filter-btn');
    let topModeVal = [];
    topModeBtns.forEach(btn => {
      if (btn.classList.contains('active') && btn.dataset.filter !== 'all') {
        topModeVal.push(btn.dataset.filter);
      }
    });
    if (topModeVal.length > 0) {
      modeFilter.push(...topModeVal);
    }

    // Top filter buttons for industry
    const topIndBtns = document.querySelectorAll('.filters-row .filter-group:nth-child(2) .filter-btn');
    let topIndVal = [];
    topIndBtns.forEach(btn => {
      if (btn.classList.contains('active')) {
        topIndVal.push(btn.textContent.trim());
      }
    });
    if (topIndVal.length > 0) {
      industryFilter.push(...topIndVal);
    }

    filteredTemplates = allTemplates.filter(t => {
      const matchSearch = !search ||
        t.name.toLowerCase().includes(search) ||
        (t.description || '').toLowerCase().includes(search) ||
        (t.industry || '').toLowerCase().includes(search) ||
        getTemplateTags(t).some(tag => tag.toLowerCase().includes(search));

      const matchIndustry = industryFilter.length === 0 || industryFilter.includes(t.industryCategory);
      const matchMode = modeFilter.length === 0 || modeFilter.includes(t.backgroundMode);
      const matchLayout = layoutFilter.length === 0 || layoutFilter.includes(t.layoutType);

      return matchSearch && matchIndustry && matchMode && matchLayout;
    });

    renderTemplates(filteredTemplates);
  }

  // Event listeners
  document.getElementById('searchInput')?.addEventListener('input', applyFilters);

  // Top filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      this.classList.toggle('active');
      applyFilters();
    });
  });

  // Sidebar checkboxes
  document.querySelectorAll('.ind-filter, .mode-filter, .layout-filter').forEach(cb => {
    cb.addEventListener('change', applyFilters);
  });

  // View toggle
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const grid = document.getElementById('templateGrid');
      if (this.dataset.view === 'list') {
        grid.classList.add('list-view');
      } else {
        grid.classList.remove('list-view');
      }
    });
  });

  // Mobile menu
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  hamburger?.addEventListener('click', function() {
    navMenu.classList.toggle('open');
    this.classList.toggle('active');
  });

  // Close menu on link click
  navMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
      navMenu.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });

  // Load templates on start
  loadTemplates();
});
