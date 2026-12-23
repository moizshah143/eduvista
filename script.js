document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    };

    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '×' : '☰';
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 700) closeMenu();
    });
  }

  const filterButtons = [...document.querySelectorAll('.filter-chip')];
  const courseTiles = [...document.querySelectorAll('.course-tile')];
  if (filterButtons.length && courseTiles.length) {
    filterButtons.forEach((button) => button.addEventListener('click', () => {
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });

      const filter = button.dataset.filter;
      courseTiles.forEach((tile) => {
        tile.hidden = filter !== 'all' && tile.dataset.category !== filter;
      });
      document.querySelectorAll('.course-group').forEach((group) => {
        group.hidden = ![...group.querySelectorAll('.course-tile')].some((tile) => !tile.hidden);
      });
    }));
    filterButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.classList.contains('active'))));
  }

  const examples = {
    html: {
      filename: 'hello.html',
      code: '<h1>KHI Score</h1>\n<p>82/3 — over 12</p>\n<button>+1 run</button>',
      tip: 'HTML gives your page its structure.',
      title: 'KHI Score',
      copy: '82/3 — over 12',
      button: '+1 run'
    },
    css: {
      filename: 'style.css',
      code: 'h1 {\n  color: #2456a6;\n  font-size: 28px;\n}\nbutton { border-radius: 8px; }',
      tip: 'CSS changes how HTML looks: colour, size and spacing.',
      title: 'Scorecard styles',
      copy: 'CSS makes the score easy to read.',
      button: 'Nice style',
      styled: true
    },
    js: {
      filename: 'script.js',
      code: 'const button = document.querySelector("button");\nbutton.addEventListener("click", () => {\n  alert("You did it!");\n});',
      tip: 'JavaScript can make a button respond to a click.',
      title: 'Add a run',
      copy: 'JavaScript updates the score on a click.',
      button: 'Click me',
      interactive: true
    }
  };

  const tabs = [...document.querySelectorAll('.play-tab')];
  const codeBlock = document.querySelector('#code-example');
  const filename = document.querySelector('#filename');
  const tip = document.querySelector('#tip-text');
  const previewCard = document.querySelector('#result-card');
  const previewTitle = document.querySelector('#result-title');
  const previewCopy = document.querySelector('#result-copy');
  const previewButton = document.querySelector('#result-button');
  let selectedExample = 'html';

  function showExample(key) {
    const example = examples[key];
    if (!example || !codeBlock) return;
    selectedExample = key;
    codeBlock.textContent = example.code;
    if (filename) filename.textContent = example.filename;
    if (tip) tip.textContent = example.tip;
    if (previewTitle) previewTitle.textContent = example.title;
    if (previewCopy) previewCopy.textContent = example.copy;
    if (previewButton) previewButton.firstChild.textContent = `${example.button} `;
    previewCard?.classList.toggle('styled-preview', Boolean(example.styled));
    previewButton?.classList.toggle('interactive-preview', Boolean(example.interactive));
    tabs.forEach((tab) => {
      const selected = tab.dataset.example === key;
      tab.classList.toggle('selected', selected);
      tab.setAttribute('aria-pressed', String(selected));
    });
  }

  if (tabs.length) {
    tabs.forEach((tab) => tab.addEventListener('click', () => showExample(tab.dataset.example)));
    showExample('html');
  }
  document.querySelector('#reset-demo')?.addEventListener('click', () => showExample('html'));

  document.querySelectorAll('.answer-toggle').forEach((button) => {
    const answer = document.getElementById(button.dataset.target);
    if (answer) button.setAttribute('aria-expanded', String(!answer.hidden));
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.target);
      if (!target) return;
      const opening = target.hidden;
      target.hidden = !opening;
      button.setAttribute('aria-expanded', String(opening));
      const indicator = button.lastElementChild;
      if (indicator) indicator.textContent = opening ? '−' : '＋';
    });
  });

  document.querySelectorAll('.quiz-options').forEach((options) => {
    const feedback = options.parentElement.querySelector('.quiz-feedback');
    options.querySelectorAll('button').forEach((button) => {
      button.addEventListener('click', () => {
        options.querySelectorAll('button').forEach((item) => {
          item.classList.remove('correct', 'incorrect');
          item.removeAttribute('aria-current');
        });
        const correct = button.dataset.correct === 'true';
        button.classList.add(correct ? 'correct' : 'incorrect');
        button.setAttribute('aria-current', 'true');
        if (feedback) {
          const explanation = button.dataset.explanation;
          feedback.textContent = explanation || (correct
            ? 'Bilkul sahi! Tumne durust jawab chuna.'
            : 'Abhi yeh jawab durust nahi. Sawal aur lesson ka example dobara dekho, phir koshish karo.');
          feedback.classList.toggle('is-correct', correct);
          feedback.classList.toggle('is-incorrect', !correct);
        }
      });
    });
  });

  const demoButton = document.querySelector('#demo-button');
  if (demoButton) demoButton.addEventListener('click', () => {
    demoButton.textContent = 'Run add ho gaya!';
    demoButton.setAttribute('aria-live', 'polite');
  });

  previewButton?.addEventListener('click', () => {
    if (!previewCopy || !previewTitle) return;
    if (selectedExample === 'js') {
      previewCopy.textContent = '83/3 — over 12. Ek run add hua!';
      previewTitle.textContent = 'Score update!';
    } else {
      previewCopy.textContent = 'Great—tumne apna pehla example chala liya.';
    }
  });

  // Coding practice now lives on the dedicated coding-lab.html page.
});