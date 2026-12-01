document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '×' : '☰';
    });
  }

  const filterButtons = [...document.querySelectorAll('.filter-chip')];
  const courseTiles = [...document.querySelectorAll('.course-tile')];
  if (filterButtons.length && courseTiles.length) {
    filterButtons.forEach((button) => button.addEventListener('click', () => {
      filterButtons.forEach((item) => item.classList.toggle('active', item === button));
      const filter = button.dataset.filter;
      courseTiles.forEach((tile) => {
        tile.hidden = filter !== 'all' && tile.dataset.category !== filter;
      });
      document.querySelectorAll('.course-group').forEach((group) => {
        const visibleTiles = [...group.querySelectorAll('.course-tile')].some((tile) => !tile.hidden);
        group.hidden = !visibleTiles;
      });
    }));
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
      code: 'h1 {\n  color: #7759f5;\n  font-size: 28px;\n}\nbutton { border-radius: 8px; }',
      tip: 'CSS changes how HTML looks: colour, size and spacing.',
      title: 'Scorecard colors',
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
    filename.textContent = example.filename;
    tip.textContent = example.tip;
    previewTitle.textContent = example.title;
    previewCopy.textContent = example.copy;
    previewButton.firstChild.textContent = `${example.button} `;
    previewCard.classList.toggle('styled-preview', Boolean(example.styled));
    previewButton.classList.toggle('interactive-preview', Boolean(example.interactive));
    tabs.forEach((tab) => tab.classList.toggle('selected', tab.dataset.example === key));
  }

  if (tabs.length) {
    tabs.forEach((tab) => tab.addEventListener('click', () => showExample(tab.dataset.example)));
    showExample('html');
  }
  document.querySelector('#reset-demo')?.addEventListener('click', () => showExample('html'));

  document.querySelectorAll('.answer-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const answer = document.getElementById(button.dataset.target);
      if (!answer) return;
      const opening = answer.hidden;
      answer.hidden = !opening;
      button.setAttribute('aria-expanded', String(opening));
      button.lastElementChild.textContent = opening ? '−' : '＋';
    });
  });

  document.querySelectorAll('.quiz-options').forEach((options) => {
    const feedback = options.parentElement.querySelector('.quiz-feedback');
    options.querySelectorAll('button').forEach((button) => {
      button.addEventListener('click', () => {
        options.querySelectorAll('button').forEach((item) => item.classList.remove('correct', 'incorrect'));
        const correct = button.dataset.correct === 'true';
        button.classList.add(correct ? 'correct' : 'incorrect');
        if (feedback) feedback.textContent = correct ? 'Bilkul sahi! Theek jawab — p tag paragraph ke liye hota hai.' : 'Dobara socho: kaunsa tag text ke paragraph ke liye hota hai?';
      });
    });
  });

  const demoButton = document.querySelector('#demo-button');
  if (demoButton) demoButton.addEventListener('click', () => {
    demoButton.innerHTML = 'Run add ho gaya! <span>✦</span>'; 
    demoButton.style.background = '#d5f76a';
    demoButton.style.color = '#20213a';
  });

  previewButton?.addEventListener('click', () => {
    if (selectedExample === 'js') {
      previewCopy.textContent = '83/3 — over 12. Ek run add hua!';
      previewTitle.textContent = 'Score update! ✦';
    } else {
      previewCopy.textContent = 'Great—tumne apna pehla example chala liya.';
    }
  });
});
