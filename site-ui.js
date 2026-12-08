(function () {
  function initHomeToc(home) {
    var labels = {
      'study-intro': ['study', 'The Study'],
      stories: ['stories', 'Five Perspectives'],
      'map-section': ['map', 'Interactive Map'],
      findings: ['findings', 'Key Findings'],
      screencast: ['screencast', 'Video'],
      team: ['team', 'Team']
    };
    var sections = Array.from(home.querySelectorAll(':scope > section.editorial-pad'));
    if (!sections.length) return;

    var layout = document.createElement('div');
    layout.className = 'home-chapters';
    var content = document.createElement('div');
    content.className = 'home-chapter-content';

    var nav = document.createElement('nav');
    nav.className = 'home-toc';
    nav.setAttribute('aria-label', 'On this page');
    var title = document.createElement('p');
    title.className = 'home-toc-title';
    title.textContent = 'On this page';
    var list = document.createElement('ul');
    nav.append(title, list);

    home.insertBefore(layout, sections[0]);
    layout.append(nav, content);
    home.classList.add('has-home-toc');

    var entries = [];
    sections.forEach(function (section) {
      content.appendChild(section);
      var key = Object.keys(labels).find(function (name) { return section.classList.contains(name); });
      if (!key) return;
      var label = labels[key];
      if (!section.id) section.id = label[0];

      var item = document.createElement('li');
      var link = document.createElement('a');
      link.href = '#' + section.id;
      link.textContent = label[1];
      item.appendChild(link);
      list.appendChild(item);
      entries.push({ section: section, link: link });
    });

    var active;
    var pending = false;
    function updateCurrentSection() {
      pending = false;
      var offset = parseFloat(getComputedStyle(entries[0].section).scrollMarginTop) || 0;
      var current = entries[0];
      for (var entry of entries) {
        if (entry.section.getBoundingClientRect().top > offset + 16) break;
        current = entry;
      }
      if (current !== active) {
        if (active) active.link.removeAttribute('aria-current');
        current.link.setAttribute('aria-current', 'location');
        active = current;
      }

      if (list.scrollWidth > list.clientWidth) {
        var bounds = list.getBoundingClientRect();
        var linkBounds = current.link.getBoundingClientRect();
        if (linkBounds.left < bounds.left) list.scrollLeft += linkBounds.left - bounds.left - 2;
        if (linkBounds.right > bounds.right) list.scrollLeft += linkBounds.right - bounds.right + 2;
      }
    }

    function scheduleTocUpdate() {
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(updateCurrentSection);
      }
    }

    window.addEventListener('scroll', scheduleTocUpdate, { passive: true });
    window.addEventListener('resize', scheduleTocUpdate);
    scheduleTocUpdate();
  }

  function refineReportToc() {
    var toc = document.getElementById('TOC');
    if (!toc) return;

    var labels = {
      'Initial Questions and Evolution': 'Research Questions',
      'Import, cleaning, and quality control': 'Cleaning & checks',
      'Analysis-specific populations': 'Analysis samples',
      '1. Spatial distribution: boroughs and ZIP codes': '1. Boroughs & ZIP codes',
      '2. Annual and monthly temporal patterns': '2. Annual & monthly trends',
      '3. Weekly and hourly rhythms': '3. Weekly & hourly patterns',
      '4. Complaint composition and category-specific trends': '4. Complaint mix & trends',
      '5. Service request closure time': '5. Closure times',
      'Additional Analysis: Modeling Service Responsiveness': 'Service Responsiveness',
      'Research question and outcome': 'Question & outcome',
      'Standardized closure probabilities': 'Standardized probabilities',
      'Model assessment and sensitivity analysis': 'Model checks',
      'Reproducibility and Project Materials': 'Reproducibility'
    };

    function shortenLabels() {
      toc.querySelectorAll('.tocify-item').forEach(function (item) {
        var fullTitle = item.textContent.trim();
        var label = labels[fullTitle];
        if (label) {
          item.title = fullTitle;
          item.textContent = label;
        }
      });
    }

    if (toc.querySelector('.tocify-item')) {
      shortenLabels();
      return;
    }

    // Tocify initializes after DOMContentLoaded on the generated report.
    var observer = new MutationObserver(function () {
      if (!toc.querySelector('.tocify-item')) return;
      observer.disconnect();
      shortenLabels();
    });
    observer.observe(toc, { childList: true, subtree: true });
  }

  function init() {
    var home = document.querySelector('.home-editorial');
    var report = document.querySelector('[data-page-kind=report]');
    if (report) {
      document.body.classList.add('editorial-report');
      refineReportToc();
    }
    document.body.classList.add(home ? 'editorial-home' : 'editorial-analysis');
    document.querySelectorAll('.navbar-brand').forEach(function (a) { a.setAttribute('aria-label','NYC 311 Explorer home'); });
    if (home) initHomeToc(home);
    if (!home) {
      var main = document.querySelector('.toc-content') || document.querySelector('.main-container');
      if (main) {
        main.querySelectorAll('pre.r, pre.sourceCode').forEach(function (pre) {
          if (pre.closest('details') || pre.closest('.sourceCode') && pre.parentElement.tagName === 'PRE') return;
          var node = pre.parentElement.classList.contains('sourceCode') && pre.parentElement.tagName === 'DIV' ? pre.parentElement : pre;
          if (node.closest('details')) return;
          var details = document.createElement('details'); details.className = 'analysis-code';
          var summary = document.createElement('summary'); summary.textContent = 'View R code';
          details.appendChild(summary); node.parentNode.insertBefore(details, node); details.appendChild(node);
        });
        main.querySelectorAll('pre').forEach(function (pre) {
        if (pre.closest('details')) return;
        var box = pre.previousElementSibling;
        if (box && box.matches('details.analysis-code')) {
        box.appendChild(pre);
        box.querySelector('summary').textContent = 'View code & output';
      }
    });
        main.querySelectorAll('h3').forEach(function (h) { if (/^graph\s+\d+$/i.test(h.textContent.trim())) h.classList.add('figure-number'); });
        var header = main.querySelector('#header');
        if (header) { var label=document.createElement('div'); label.className='analysis-kicker'; label.textContent=report ? 'NYC / 311   ·   Research report' : 'NYC / 311   ·   Research notebook'; header.insertBefore(label, header.firstChild); }
      }
    }
    document.querySelectorAll('.navbar-nav > li.dropdown').forEach(function(li) {
      var toggle = li.querySelector('.dropdown-toggle'), menu = li.querySelector('.dropdown-menu');
      if (!toggle || !menu || menu.querySelector('.editorial-menu-heading')) return;
      var heading = document.createElement('li'); heading.className = 'editorial-menu-heading';
      heading.textContent = toggle.textContent.trim() === 'Explore' ? 'EXPLORE THE STUDY' : 'DATA & METHODS';
      menu.insertBefore(heading, menu.firstChild);
      Array.from(menu.querySelectorAll('li > a')).forEach(function(a,i) {
        var num = document.createElement('span'); num.className = 'menu-index'; num.setAttribute('aria-hidden','true'); num.textContent = String(i+1).padStart(2,'0'); a.insertBefore(num,a.firstChild);
      });
    });
    var foot = document.querySelector('.editorial-footer'); if (foot) document.body.appendChild(foot);
    // Handle section links from home after R Markdown's floating TOC has initialized.
    if (location.hash) window.setTimeout(function () { var target=document.getElementById(decodeURIComponent(location.hash.slice(1))); if(target) target.scrollIntoView({block:'start'}); },350);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
