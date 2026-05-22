// ===========================
// SHOPNOW — GLOBAL SCRIPT
// ===========================

// ---- Fixed Header scroll shadow ----
function setupScrollHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ---- Hamburger / Mobile Nav ----
function setupHamburger() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if (!hamburger || !nav) return;

  function openMenu() {
    nav.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    const s = hamburger.querySelectorAll('span');
    s[0].style.cssText = 'transform:translateY(7px) rotate(45deg)';
    s[1].style.cssText = 'opacity:0;transform:scaleX(0)';
    s[2].style.cssText = 'transform:translateY(-7px) rotate(-45deg)';
  }

  function closeMenu() {
    nav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.querySelectorAll('span').forEach(s => s.style.cssText = '');
  }

  hamburger.addEventListener('click', e => {
    e.stopPropagation();
    nav.classList.contains('open') ? closeMenu() : openMenu();
  });

  nav.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('click', e => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) closeMenu();
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
}

// ---- Toast Notification ----
function showToast(msg, type = 'success') {
  const old = document.getElementById('sn-toast');
  if (old) old.remove();

  const colors = { success: '#27ae60', error: '#e74c3c', info: '#2980b9' };
  const icons  = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };

  const toast = document.createElement('div');
  toast.id = 'sn-toast';
  toast.innerHTML = `<i class="fas ${icons[type]}"></i><span>${msg}</span>`;
  Object.assign(toast.style, {
    position: 'fixed', bottom: '2rem', right: '2rem',
    background: '#1a1a2e', color: '#fff',
    padding: '1rem 1.5rem', borderRadius: '14px',
    fontFamily: "'DM Sans', sans-serif", fontSize: '0.93rem', fontWeight: '500',
    display: 'flex', alignItems: 'center', gap: '0.6rem',
    boxShadow: '0 8px 32px rgba(0,0,0,0.22)',
    zIndex: '99999', borderLeft: `4px solid ${colors[type]}`,
    transform: 'translateY(100px)', opacity: '0',
    transition: 'all 0.35s cubic-bezier(0.34,1.56,0.64,1)',
    maxWidth: '340px', wordBreak: 'break-word'
  });
  document.body.appendChild(toast);

  requestAnimationFrame(() => requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  }));

  setTimeout(() => {
    toast.style.transform = 'translateY(100px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// ---- Add to Cart buttons (product pages) ----
function setupAddToCartButtons() {
  document.querySelectorAll('.btn-sm[data-product]').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();

      const product = {
        id:       this.dataset.product,
        name:     this.dataset.name,
        price:    parseInt(this.dataset.price),
        image:    this.dataset.image,
        category: this.dataset.category || 'General'
      };

      ShopCart.addItem(product);

      // Button feedback
      const orig = this.innerHTML;
      this.innerHTML = '<i class="fas fa-check"></i> Added!';
      this.style.background = '#27ae60';
      this.disabled = true;
      setTimeout(() => {
        this.innerHTML = orig;
        this.style.background = '';
        this.disabled = false;
      }, 1800);

      showToast(`"${product.name}" cart mein add ho gaya!`);
    });
  });
}

// ---- Scroll Reveal ----
function setupScrollReveal() {
  const items = document.querySelectorAll(
    '.product-card, .cat-card, .mission-card, .team-card, .contact-item, .highlight, .stat'
  );
  if (!items.length) return;

  // inject style once
  if (!document.getElementById('reveal-style')) {
    const st = document.createElement('style');
    st.id = 'reveal-style';
    st.textContent = '.sn-revealed { opacity:1 !important; transform:translateY(0) !important; }';
    document.head.appendChild(st);
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('sn-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  items.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    obs.observe(el);
  });
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  setupScrollHeader();
  setupHamburger();
  ShopCart.updateAllBadges();   // always sync badge on page load
  setupAddToCartButtons();
  setupScrollReveal();
});
