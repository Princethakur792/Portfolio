const button = document.querySelector('.menu-button');
const nav = document.querySelector('.nav nav');

button?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  document.body.classList.toggle('menu-open', isOpen);
  document.documentElement.classList.toggle('menu-open', isOpen);
  button.textContent = isOpen ? 'Close' : 'Menu';
});

// Close drawer when any nav link is clicked
nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      document.body.classList.remove('menu-open');
      document.documentElement.classList.remove('menu-open');
      if (button) button.textContent = 'Menu';
    }
  });
});

const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

function setTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('light-theme', isLight);
  themeToggle?.setAttribute('aria-pressed', String(isLight));
  themeToggle?.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} mode`);
  themeToggle?.setAttribute('title', `Switch to ${isLight ? 'dark' : 'light'} mode`);
}

setTheme(savedTheme || (prefersLight ? 'light' : 'dark'));

themeToggle?.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
  setTheme(nextTheme);
  localStorage.setItem('portfolio-theme', nextTheme);
});

const aiWidget = document.querySelector('.portfolio-ai');
const aiLauncher = document.querySelector('.ai-launcher');
const aiClose = document.querySelector('.ai-close');
const aiForm = document.querySelector('.ai-form');
const aiInput = document.querySelector('#ai-question');
const aiMessages = document.querySelector('.ai-messages');

const portfolioAnswers = [
  { keys: ['skill', 'technology', 'tech', 'tool'], answer: 'Prince is building with HTML, CSS, JavaScript, C, C++, Python, Git, and GitHub.' },
  { keys: ['education', 'college', 'study', 'b.tech', 'degree'], answer: 'Prince is pursuing B.Tech CSE at KCC Institute of Technology & Management, Greater Noida (2026–2030).' },
  { keys: ['project', 'work', 'spotify', 'built'], answer: 'His practice work includes a Spotify Clone, a personal landing page, a task tracker, and Python learning utilities.' },
  { keys: ['contact', 'email', 'phone', 'reach', 'hire'], answer: 'You can email Prince at princethakur7739720@gmail.com or call +91 7739720792.' },
  { keys: ['about', 'who', 'prince', 'yourself'], answer: 'Prince Kumar is a B.Tech CSE student and aspiring full stack developer focused on clean, useful web experiences.' },
];

function addAiMessage(message, type) {
  if (!aiMessages) return;
  const bubble = document.createElement('p');
  bubble.className = `ai-message ${type}`;
  bubble.textContent = message;
  aiMessages.appendChild(bubble);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function replyToQuestion(question) {
  const normalized = question.toLowerCase();
  const match = portfolioAnswers.find(({ keys }) => keys.some((key) => normalized.includes(key)));
  return match?.answer || 'I can help with Prince’s skills, education, projects, or contact details. Try asking about one of those!';
}

function updateAiPanelPosition() {
  if (!aiWidget) return;
  const widgetRect = aiWidget.getBoundingClientRect();
  aiWidget.classList.toggle('chat-opens-right', widgetRect.left < window.innerWidth / 2);
}

function openAi() {
  updateAiPanelPosition();
  aiWidget?.classList.add('is-open');
  aiLauncher?.setAttribute('aria-expanded', 'true');
  document.querySelector('.ai-panel')?.setAttribute('aria-hidden', 'false');
  aiInput?.focus();
}

function closeAi() {
  aiWidget?.classList.remove('is-open');
  aiLauncher?.setAttribute('aria-expanded', 'false');
  document.querySelector('.ai-panel')?.setAttribute('aria-hidden', 'true');
}

aiLauncher?.addEventListener('click', (event) => {
  if (ignoreAiClick) {
    event.preventDefault();
    return;
  }
  openAi();
});
aiClose?.addEventListener('click', closeAi);
document.querySelectorAll('.ai-prompts button').forEach((prompt) => {
  prompt.addEventListener('click', () => {
    const question = prompt.dataset.question || prompt.textContent;
    addAiMessage(question, 'user');
    addAiMessage(replyToQuestion(question), 'bot');
  });
});
aiForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const question = aiInput?.value.trim();
  if (!question) return;
  addAiMessage(question, 'user');
  addAiMessage(replyToQuestion(question), 'bot');
  aiInput.value = '';
});

let dragStart = null;
let isDraggingAi = false;
let ignoreAiClick = false;

aiLauncher?.addEventListener('pointerdown', (event) => {
  if (event.button !== undefined && event.button !== 0) return;
  const rect = aiWidget.getBoundingClientRect();
  dragStart = {
    pointerId: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    left: rect.left,
    top: rect.top,
  };
  aiLauncher.setPointerCapture?.(event.pointerId);
});

aiLauncher?.addEventListener('pointermove', (event) => {
  if (!dragStart || event.pointerId !== dragStart.pointerId) return;
  const distance = Math.hypot(event.clientX - dragStart.x, event.clientY - dragStart.y);
  if (distance < 6) return;

  isDraggingAi = true;
  aiWidget.classList.add('is-dragging');
  const widgetWidth = aiWidget.offsetWidth;
  const widgetHeight = aiLauncher.offsetHeight;
  const left = Math.min(Math.max(8, dragStart.left + event.clientX - dragStart.x), window.innerWidth - widgetWidth - 8);
  const top = Math.min(Math.max(8, dragStart.top + event.clientY - dragStart.y), window.innerHeight - widgetHeight - 8);
  aiWidget.style.left = `${left}px`;
  aiWidget.style.top = `${top}px`;
  aiWidget.style.right = 'auto';
  aiWidget.style.bottom = 'auto';
  updateAiPanelPosition();
});

aiLauncher?.addEventListener('pointerup', (event) => {
  if (!dragStart || event.pointerId !== dragStart.pointerId) return;
  if (isDraggingAi) {
    ignoreAiClick = true;
    setTimeout(() => { ignoreAiClick = false; }, 0);
  }
  aiWidget.classList.remove('is-dragging');
  dragStart = null;
  isDraggingAi = false;
});

window.addEventListener('resize', updateAiPanelPosition);
updateAiPanelPosition();
