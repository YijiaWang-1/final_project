(function () {
  function init() {
    var home = document.querySelector('.home-editorial');
    var report = document.querySelector('[data-page-kind=report]');
    if (report) document.body.classList.add('editorial-report');
    document.body.classList.add(home ? 'editorial-home' : 'editorial-analysis');
    document.querySelectorAll('.navbar-brand').forEach(function (a) { a.setAttribute('aria-label','NYC 311 Explorer home'); });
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
