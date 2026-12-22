// ========================================
// GERENCIAMENTO DE TEMA
// ========================================

const themeToggle = document.querySelector('.theme-toggle');
const themeLabel = document.querySelector('.theme-label');
const html = document.documentElement;

// Verifica preferência salva ou do sistema
function getInitialTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    return savedTheme;
  }
  
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

// Aplica o tema (com RAF para otimização)
function applyTheme(theme) {
  requestAnimationFrame(() => {
    html.setAttribute('data-theme', theme);
    
    if (themeLabel) {
      themeLabel.textContent = theme === 'dark' ? 'Escuro' : 'Claro';
    }
    
    // Atualiza aria-pressed para acessibilidade
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
    
    // Atualiza meta theme-color
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#1a2420' : '#4a9d7f');
    }
    
    localStorage.setItem('theme', theme);
  });
}

// Alterna o tema
function toggleTheme() {
  const currentTheme = html.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  // Adiciona classe de transição suave
  html.classList.add('theme-transitioning');
  
  applyTheme(newTheme);
  
  // Remove classe após transição
  setTimeout(() => {
    html.classList.remove('theme-transitioning');
  }, 400);
}

// Inicializa o tema (apenas atualiza elementos, tema já aplicado inline)
const initialTheme = getInitialTheme();
if (themeLabel) {
  themeLabel.textContent = initialTheme === 'dark' ? 'Escuro' : 'Claro';
}
if (themeToggle) {
  themeToggle.setAttribute('aria-pressed', initialTheme === 'dark' ? 'true' : 'false');
}

// Event listener para o botão
if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

// ========================================
// ANIMAÇÃO DE FADE-IN COM INTERSECTION OBSERVER
// ========================================

const observerOptions = {
  root: null,
  rootMargin: '0px 0px -50px 0px',
  threshold: 0.15
};

const observerCallback = (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Use requestAnimationFrame para melhor performance
      requestAnimationFrame(() => {
        entry.target.classList.add('visible');
      });
      // Desconecta depois de observar (economiza recursos)
      observer.unobserve(entry.target);
    }
  });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);

// Observa todos os blocos de reflexão (lazy)
const reflectionBlocks = document.querySelectorAll('.reflection-block');
reflectionBlocks.forEach(block => {
  observer.observe(block);
});

// ========================================
// SUPORTE A PREFERS-REDUCED-MOTION
// ========================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  // Aplica imediatamente a classe 'visible' se o usuário prefere movimento reduzido
  reflectionBlocks.forEach(block => {
    block.classList.add('visible');
  });
}

// ========================================
// LISTENER PARA MUDANÇA DE PREFERÊNCIA DE TEMA DO SISTEMA
// ========================================

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  // Só atualiza se o usuário não tiver definido preferência manual
  if (!localStorage.getItem('theme')) {
    applyTheme(e.matches ? 'dark' : 'light');
  }
});
