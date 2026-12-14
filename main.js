/* ══════════════════════════════════════════
   NAV — add scrolled class & mobile toggle
══════════════════════════════════════════ */
const nav = document.getElementById('main-nav');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

/* ══════════════════════════════════════════
   TYPEWRITER
══════════════════════════════════════════ */
const phrases = [
  'Software Developer.',
  'Backend Engineer.',
  'Full-Stack Builder.',
  'Python Developer.',
  'Web Developer.',
];
let pIdx = 0, cIdx = 0, deleting = false;
const twEl = document.getElementById('tw-text');

function type() {
  const phrase = phrases[pIdx];
  if (!deleting) {
    twEl.textContent = phrase.slice(0, ++cIdx);
    if (cIdx === phrase.length) { deleting = true; setTimeout(type, 1800); return; }
  } else {
    twEl.textContent = phrase.slice(0, --cIdx);
    if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; }
  }
  setTimeout(type, deleting ? 40 : 65);
}
setTimeout(type, 1200);

/* ══════════════════════════════════════════
   SCROLL REVEAL  (IntersectionObserver)
══════════════════════════════════════════ */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

/* ══════════════════════════════════════════
   PROJECT SCROLL-ZOOM
══════════════════════════════════════════ */
function initProjectScroll() {
  const sections = document.querySelectorAll('.project-scroll-section');
  const dots     = document.querySelectorAll('.project-dot');

  if (!sections.length) return;

  function lerp(a, b, t) { return a + (b - a) * t; }
  let scrollFrame = null;

  function ease(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function onScroll() {
    const isMobile = window.innerWidth <= 900;

    if (isMobile) {
      sections.forEach(section => {
        const showcase = section.querySelector('.project-showcase');
        if (showcase) {
          showcase.style.transform = '';
          showcase.style.borderRadius = '';
        }
      });
      return;
    }

    sections.forEach((section, si) => {
      const showcase = section.querySelector('.project-showcase');
      if (!showcase) return;

      const rect      = section.getBoundingClientRect();
      const sHeight   = section.offsetHeight;
      const vHeight   = window.innerHeight;

      const scrolled  = -rect.top; 
      const total     = Math.max(1, sHeight - vHeight);
      const progress  = Math.max(0, Math.min(1, scrolled / total));

      let scale, radius;
      const minScale = 0.88;
      const maxScale = 1.02;

      if (progress < 0.3) {
        const t = ease(progress / 0.3);
        scale  = lerp(minScale, maxScale, t);   
        radius = lerp(20, 0, t);
      } else if (progress < 0.4) {
        scale  = maxScale;                 
        radius = 0;
      } else {
        const t = ease((progress - 0.4) / 0.4);
        scale  = lerp(maxScale, minScale, t);  
        radius = lerp(0, 20, t);
      }

      showcase.style.transform    = `scale(${scale})`;
      showcase.style.borderRadius = `${radius}px`;

      if (dots.length) {
        dots.forEach((d, di) => d.classList.toggle('active', di === si && progress > 0.05 && progress < 0.95));
      }
    });
  }

  function scheduleScrollUpdate() {
    if (scrollFrame !== null) return;
    scrollFrame = window.requestAnimationFrame(() => {
      scrollFrame = null;
      onScroll();
    });
  }

  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  window.addEventListener('resize', scheduleScrollUpdate, { passive: true });
  onScroll();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProjectScroll);
} else {
  initProjectScroll();
}

/* ══════════════════════════════════════════
   TECH STACK GRID
══════════════════════════════════════════ */
const skills = [
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'Django', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg' },
  { name: 'Flask', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg' },
  { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'AWS', icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 77'%3E%3Cpath fill='%23252F3E' d='M36 33.4c0 1.6.2 2.9.5 3.8.3.9.8 1.9 1.4 3 .2.4.3.7.3 1 0 .4-.3.9-.9 1.3l-2.9 1.9c-.4.3-.8.4-1.2.4-.5 0-.9-.2-1.4-.7-.6-.7-1.2-1.4-1.6-2.2-.5-.8-.9-1.7-1.4-2.8-3.5 4.2-7.9 6.3-13.2 6.3-3.8 0-6.8-1.1-9-3.2-2.2-2.2-3.4-5-3.4-8.6 0-3.8 1.3-6.9 4-9.2 2.7-2.3 6.3-3.5 10.9-3.5 1.5 0 3.1.1 4.7.4 1.6.2 3.3.6 5.1 1v-3.3c0-3.4-.7-5.8-2.1-7.2-1.4-1.4-3.8-2.1-7.2-2.1-1.6 0-3.2.2-4.8.6-1.6.4-3.2.9-4.7 1.5-.7.3-1.2.5-1.6.6-.3.1-.6.1-.8.1-.7 0-1.1-.5-1.1-1.6v-2.5c0-.8.1-1.4.4-1.8.3-.4.8-.7 1.5-1.1 1.5-.8 3.3-1.4 5.4-1.9 2.1-.5 4.3-.8 6.7-.8 5.1 0 8.9 1.2 11.3 3.5 2.4 2.3 3.6 5.8 3.6 10.6v14zm-18.3 6.2c1.5 0 3-.3 4.6-.8 1.6-.5 3-1.5 4.2-2.9.7-.8 1.2-1.8 1.5-2.8.3-1.1.4-2.3.4-3.8v-1.8c-1.3-.3-2.7-.6-4.1-.8-1.4-.2-2.8-.3-4.1-.3-3 0-5.2.6-6.6 1.8-1.5 1.2-2.2 2.9-2.2 5.1 0 2.1.5 3.6 1.6 4.7 1 1.1 2.7 1.6 5 1.6zm35.5 4.7c-.8 0-1.3-.1-1.7-.4-.4-.3-.7-.8-1-1.7L40 7.7c-.3-.9-.4-1.5-.4-1.8 0-.7.4-1.1 1.1-1.1h4.6c.8 0 1.4.1 1.7.4.4.3.7.8.9 1.7l7.5 29.6 7-29.6c.2-.9.5-1.4.9-1.7.4-.3 1-.4 1.8-.4h3.7c.8 0 1.4.1 1.8.4.4.3.7.8.9 1.7l7.1 30 7.7-30c.3-.9.6-1.4.9-1.7.4-.3 1-.4 1.7-.4h4.3c.7 0 1.1.4 1.1 1.1 0 .2 0 .4-.1.7-.1.3-.2.7-.3 1.2L82 42.2c-.3.9-.6 1.4-1 1.7-.4.3-1 .4-1.7.4h-4c-.8 0-1.4-.1-1.8-.4-.4-.3-.7-.9-.9-1.7l-7-28.9-6.9 28.9c-.2.9-.5 1.4-.9 1.7-.4.3-1 .4-1.8.4h-4zm55.5 1.2c-2.3 0-4.5-.3-6.7-.8-2.2-.5-3.9-1.1-5-1.8-.7-.4-1.2-.8-1.4-1.3-.2-.4-.3-.9-.3-1.3v-2.6c0-1.1.4-1.6 1.1-1.6.3 0 .6.1.9.2.3.1.8.3 1.3.5 1.8.8 3.7 1.4 5.7 1.8 2 .4 4 .6 6 .6 3.2 0 5.6-.6 7.3-1.7 1.7-1.1 2.6-2.7 2.6-4.8 0-1.4-.4-2.6-1.3-3.5-.9-.9-2.5-1.8-4.9-2.5l-7.1-2.2c-3.6-1.1-6.2-2.8-7.9-4.9-1.7-2.1-2.5-4.5-2.5-7.1 0-2.1.4-3.9 1.3-5.5.9-1.6 2.1-3 3.6-4.1 1.5-1.1 3.2-2 5.2-2.6 2-.6 4.1-.9 6.3-.9 1.1 0 2.2.1 3.3.2 1.1.1 2.2.3 3.2.5 1 .2 1.9.5 2.8.8.9.3 1.6.6 2.1.9.7.4 1.2.8 1.5 1.3.3.4.5 1 .5 1.7v2.4c0 1.1-.4 1.6-1.2 1.6-.4 0-1.1-.2-2-.6-3-1.4-6.3-2-10-2-2.9 0-5.1.5-6.7 1.4-1.6 1-2.4 2.4-2.4 4.4 0 1.4.5 2.6 1.5 3.6 1 .9 2.8 1.8 5.4 2.6l6.9 2.2c3.5 1.1 6.1 2.7 7.7 4.7 1.6 2 2.4 4.3 2.4 7 0 2.1-.4 4-1.3 5.7-.9 1.7-2.1 3.1-3.6 4.3-1.6 1.2-3.4 2.1-5.5 2.7-2.2.7-4.5 1-7 1z'/%3E%3Cpath fill='%23FF9900' fill-rule='evenodd' d='M115.6 58.6C101.9 68.7 82 74.1 64.9 74.1c-24 0-45.6-8.9-61.9-23.6-1.3-1.2-.1-2.8 1.4-1.9 17.6 10.2 39.4 16.4 61.9 16.4 15.2 0 31.9-3.1 47.2-9.7 2.3-1 4.3 1.5 2.1 3.3z'/%3E%3Cpath fill='%23FF9900' fill-rule='evenodd' d='M121.3 52.1c-1.8-2.3-11.6-1.1-16-.5-1.3.2-1.5-1-.3-1.9 7.8-5.5 20.7-3.9 22.2-2.1 1.5 1.9-.4 14.8-7.8 21-1.1.9-2.2.4-1.7-.8 1.7-4.2 5.4-13.5 3.6-15.7z'/%3E%3C/svg%3E" },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { name: 'OAuth', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Oauth_logo.svg' },
  { name: 'JWT', icon: 'https://www.svgrepo.com/show/306280/jsonwebtokens.svg' },
  { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
  { name: 'PyCharm', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pycharm/pycharm-original.svg' },
  { name: 'Cursor', icon: 'https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/light/cursor.png' },
  { name: 'Claude', icon: 'https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/light/claude-color.png' },
];

const skillsGrid = document.getElementById('skills-grid');

skills.forEach(skill => {
  const card = document.createElement('div');
  card.classList.add('skill-card');
  
  card.innerHTML = `
    <img src="${skill.icon}" alt="${skill.name}" class="skill-icon">
    <p class="skill-name">${skill.name}</p>
  `;

  skillsGrid.appendChild(card);
});

/* ══════════════════════════════════════════
   MOUSE GLOW
══════════════════════════════════════════ */
const glow = document.getElementById('mouse-glow');

if (glow) {
  window.addEventListener('mousemove', (e) => {
    glow.style.setProperty('--mouse-x', `${e.clientX}px`);
    glow.style.setProperty('--mouse-y', `${e.clientY}px`);
  }, { passive: true });
}
