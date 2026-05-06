/* ===== 다크모드 토글 ===== */
const themeToggle = document.getElementById('themeToggle');
const icon = themeToggle.querySelector('i');

// 저장된 테마 불러오기
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateIcon(next);
});

function updateIcon(theme) {
  icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

/* ===== 네비게이션 스크롤 효과 ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ===== 모바일 햄버거 메뉴 ===== */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

// 메뉴 항목 클릭 시 닫기
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});

/* ===== 스크롤 등장 애니메이션 ===== */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // 한 번만 실행
      }
    });
  },
  { threshold: 0.15 }
);

// 섹션 내 주요 요소에 fade-in 적용
document.querySelectorAll(
  '.about-grid, .skill-card, .portfolio-card, .contact-form, .contact-info'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

/* ===== 연락처 폼 ===== */
const contactForm = document.getElementById('contactForm');
const formNotice = document.getElementById('formNotice');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // honeypot 스팸 방지
  if (contactForm._honey.value) return;

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    showNotice('모든 항목을 입력해주세요.', 'error');
    return;
  }

  // 실제 전송 로직은 EmailJS 등으로 교체 예정
  showNotice(`${name}님, 메시지가 전송되었습니다! 24시간 내 답변드리겠습니다. 🎉`, 'success');
  contactForm.reset();
});

function showNotice(msg, type) {
  formNotice.textContent = msg;
  formNotice.style.color = type === 'success' ? 'var(--primary)' : '#f87171';
  setTimeout(() => { formNotice.textContent = ''; }, 5000);
}

/* ===== 네비게이션 활성 링크 표시 ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}`
      ? 'var(--primary)'
      : '';
  });
});
