// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');
if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  // Close on link click (mobile)
  navList.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    if (window.innerWidth < 768) {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  }));
}

// Smooth scroll for in-page links
const inPageLinks = document.querySelectorAll('a[href^="#"]');
const headerHeight = 64; // sticky header height
inPageLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - (headerHeight - 1);
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

// Student area: simple mock login using localStorage
const loginForm = document.getElementById('login-form');
const studentGuest = document.getElementById('student-guest');
const studentDashboard = document.getElementById('student-dashboard');
const studentNameEl = document.getElementById('student-name');
const logoutBtn = document.getElementById('logout-btn');

function renderAuth() {
  const userJson = localStorage.getItem('fp_user');
  if (userJson) {
    const user = JSON.parse(userJson);
    studentGuest?.classList.add('hidden');
    studentDashboard?.classList.remove('hidden');
    if (studentNameEl) studentNameEl.textContent = user.name.split(' ')[0];
  } else {
    studentGuest?.classList.remove('hidden');
    studentDashboard?.classList.add('hidden');
  }
}

loginForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(loginForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '').trim();
  if (!name || !email || password.length < 6) {
    notify('Preencha os campos corretamente (senha com 6+ caracteres).', 'error');
    return;
  }
  localStorage.setItem('fp_user', JSON.stringify({ name, email }));
  notify('Login realizado com sucesso. Bem-vindo!', 'success');
  renderAuth();
});

logoutBtn?.addEventListener('click', () => {
  localStorage.removeItem('fp_user');
  renderAuth();
  notify('Você saiu da sua conta.', 'info');
});

renderAuth();

// Tabs inside student dashboard
const tabButtons = document.querySelectorAll('.tab');
const tabPanels = {
  treinos: document.getElementById('tab-treinos'),
  pagamentos: document.getElementById('tab-pagamentos'),
  agendamentos: document.getElementById('tab-agendamentos')
};

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = btn.getAttribute('data-tab');
    if (!tab) return;
    // switch active button
    tabButtons.forEach((b) => b.classList.toggle('active', b === btn));
    // show panel
    Object.entries(tabPanels).forEach(([key, panel]) => {
      if (!panel) return;
      panel.classList.toggle('hidden', key !== tab);
    });
  });
});

// Contact form (mock)
const contactForm = document.getElementById('contact-form');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!(form instanceof HTMLFormElement)) return;
  form.reset();
  notify('Mensagem enviada! Em breve entraremos em contato.', 'success');
});

// Toast notifications
function notify(message, type = 'info') {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.setAttribute('role', 'status');
  const color = type === 'success' ? 'var(--color-accent)' : type === 'error' ? '#ff4757' : 'var(--color-primary)';
  Object.assign(toast.style, {
    position: 'fixed', left: '50%', bottom: '22px', transform: 'translateX(-50%)',
    background: '#0e1320', color: '#fff', padding: '12px 16px', borderRadius: '12px',
    boxShadow: '0 10px 24px rgba(0,0,0,.25)', zIndex: 2000, border: `2px solid ${color}`,
  });
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// Leaflet map init
const mapEl = document.getElementById('map');
if (mapEl && typeof L !== 'undefined') {
  const map = L.map(mapEl, { scrollWheelZoom: false }).setView([-23.561414, -46.65645], 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
  const marker = L.marker([-23.561414, -46.65645]).addTo(map);
  marker.bindPopup('<b>Fitness Pro</b><br>Av. Paulista, 1000');
}