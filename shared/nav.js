// Shared Nav + Footer with mobile drawer
(function(){
  const I18N = {
    de: { nav_menu:'Karte', nav_order:'Bestellen', nav_reserve:'Reservieren', nav_catering:'Catering', nav_about:'Konzept', nav_contact:'Kontakt', cta:'Reservieren' },
    en: { nav_menu:'Menu', nav_order:'Order', nav_reserve:'Reserve', nav_catering:'Catering', nav_about:'Concept', nav_contact:'Contact', cta:'Reserve' }
  };
  window.getLang = () => localStorage.getItem('ikigai-lang') || 'de';
  window.setLang = (l) => { localStorage.setItem('ikigai-lang', l); location.reload(); };

  window.renderNav = (active) => {
    const lang = getLang(); const t = I18N[lang];
    const here = (n) => n === active ? 'active' : '';
    document.body.insertAdjacentHTML('afterbegin', `
    <nav class="nav">
      <a href="index.html" class="logo"><span class="logo-dot"></span>IKIGAI</a>
      <div class="nav-links">
        <a href="speisekarte.html" class="${here('menu')}">${t.nav_menu}</a>
        <a href="bestellen.html" class="${here('order')}">${t.nav_order}</a>
        <a href="reservieren.html" class="${here('reserve')}">${t.nav_reserve}</a>
        <a href="catering.html" class="${here('catering')}">${t.nav_catering}</a>
        <a href="ueber-uns.html" class="${here('about')}">${t.nav_about}</a>
        <a href="kontakt.html" class="${here('contact')}">${t.nav_contact}</a>
      </div>
      <div class="nav-right">
        <div class="lang-toggle">
          <button onclick="setLang('de')" class="${lang==='de'?'active':''}">DE</button>
          <button onclick="setLang('en')" class="${lang==='en'?'active':''}">EN</button>
        </div>
        <a href="reservieren.html" class="btn nav-cta">${t.cta}</a>
        <button class="nav-burger" onclick="toggleDrawer(true)" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
    <div class="nav-drawer" id="nav-drawer">
      <div class="nav-drawer-overlay" onclick="toggleDrawer(false)"></div>
      <div class="nav-drawer-panel">
        <div class="nav-drawer-head">
          <a href="index.html" class="logo"><span class="logo-dot"></span>IKIGAI</a>
          <button class="nav-drawer-close" onclick="toggleDrawer(false)" aria-label="Close">×</button>
        </div>
        <div class="nav-drawer-links">
          <a href="speisekarte.html" class="${here('menu')}"><span class="n">01</span>${t.nav_menu}</a>
          <a href="bestellen.html" class="${here('order')}"><span class="n">02</span>${t.nav_order}</a>
          <a href="reservieren.html" class="${here('reserve')}"><span class="n">03</span>${t.nav_reserve}</a>
          <a href="catering.html" class="${here('catering')}"><span class="n">04</span>${t.nav_catering}</a>
          <a href="ueber-uns.html" class="${here('about')}"><span class="n">05</span>${t.nav_about}</a>
          <a href="kontakt.html" class="${here('contact')}"><span class="n">06</span>${t.nav_contact}</a>
        </div>
        <div class="nav-drawer-foot">
          <div class="lang-toggle">
            <button onclick="setLang('de')" class="${lang==='de'?'active':''}">DE</button>
            <button onclick="setLang('en')" class="${lang==='en'?'active':''}">EN</button>
          </div>
          <a href="reservieren.html" class="btn" style="flex:1; text-align:center; justify-content:center;">${t.cta}</a>
        </div>
        <div class="nav-drawer-meta">
          <p><b>Hochstraße 31</b><br/>52525 Heinsberg</p>
          <p><a href="tel:+4924520000000">+49 2452 ·············</a></p>
        </div>
      </div>
    </div>`);
  };

  window.toggleDrawer = (open) => {
    const d = document.getElementById('nav-drawer');
    if (!d) return;
    if (open) { d.classList.add('on'); document.body.style.overflow = 'hidden'; }
    else { d.classList.remove('on'); document.body.style.overflow = ''; }
  };

  window.renderFooter = () => {
    const lang = getLang();
    document.body.insertAdjacentHTML('beforeend', `
    <footer>
      <div class="container">
        <div class="foot-grid">
          <div>
            <a href="index.html" class="logo" style="color:var(--cream);"><span class="logo-dot"></span>IKIGAI</a>
            <p style="margin-top:20px; max-width:340px;">${lang==='de'
              ? 'Asiatische Küche in Heinsberg. 17 Plätze, offene Küche, drei Küchen — eine Leidenschaft.'
              : 'Asian kitchen in Heinsberg. 17 seats, open kitchen, three cuisines — one craft.'}</p>
          </div>
          <div>
            <h4>${lang==='de'?'Besuchen':'Visit'}</h4>
            <p>Hochstraße 31<br/>52525 Heinsberg</p>
            <p style="margin-top:10px;"><a href="tel:+4924520000000">+49 2452 ·············</a><br/><a href="mailto:hallo@ikigai.de">hallo@ikigai.de</a></p>
          </div>
          <div>
            <h4>${lang==='de'?'Öffnung':'Hours'}</h4>
            <p>Mo · Ruhetag<br/>Di–Do · 17—22<br/>Fr–Sa · 12—23<br/>So · 12—22</p>
          </div>
          <div>
            <h4>${lang==='de'?'Entdecken':'Discover'}</h4>
            <a href="speisekarte.html">${lang==='de'?'Karte':'Menu'}</a>
            <a href="bestellen.html">${lang==='de'?'Abholen':'Takeaway'}</a>
            <a href="catering.html">Catering</a>
            <a href="ueber-uns.html">${lang==='de'?'Konzept':'Concept'}</a>
          </div>
        </div>
        <div class="foot-bottom">
          <span>© 2025 IKIGAI</span>
          <span>Impressum · Datenschutz · AGB</span>
        </div>
      </div>
    </footer>`);
  };

  window.addEventListener('DOMContentLoaded', () => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  });
})();
