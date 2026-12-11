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

  // Lesson practice workspaces: one isolated, editable playground after every lesson.
  const lessonStarters = {
    html: {
      html: '<main class="card">\\n  <h1>My first page</h1>\\n  <p>I am learning HTML.</p>\\n  <button id="hello">Say hello</button>\\n</main>',
      css: 'body { font-family: Arial, sans-serif; padding: 24px; background: #f3f6fb; }\\n.card { max-width: 420px; padding: 24px; background: white; border-radius: 12px; }\\nh1 { color: #2456a6; }\\nbutton { padding: 10px 14px; border: 0; border-radius: 7px; background: #2456a6; color: white; }',
      js: 'document.querySelector("#hello").addEventListener("click", () => {\\n  alert("Great work!");\\n});'
    },
    css: {
      html: '<div class="profile">\\n  <h1>Moiz Learner</h1>\\n  <p>My first styled card.</p>\\n  <button>View profile</button>\\n</div>',
      css: 'body { font-family: Arial, sans-serif; background: #eef3f9; padding: 24px; }\\n.profile { background: white; padding: 24px; border-radius: 14px; max-width: 360px; }\\nh1 { color: #2456a6; }\\nbutton { background: #2456a6; color: white; padding: 10px 16px; border: 0; border-radius: 8px; }',
      js: '// Try adding a click event to the button.'
    },
    javascript: {
      html: '<h1 id="score">Score: 82</h1>\\n<button id="add">Add one run</button>',
      css: 'body { font-family: Arial, sans-serif; padding: 24px; }\\nbutton { padding: 10px 14px; border: 0; border-radius: 7px; background: #2456a6; color: white; cursor: pointer; }',
      js: 'let runs = 82;\\ndocument.querySelector("#add").addEventListener("click", () => {\\n  runs = runs + 1;\\n  document.querySelector("#score").textContent = "Score: " + runs;\\n});'
    },
    bootstrap: {
      html: '<div class="container">\\n  <div class="row">\\n    <div class="col">\\n      <div class="card">\\n        <div class="card-body">\\n          <h2>My course</h2>\\n          <p>Learning Bootstrap layout.</p>\\n          <button class="btn">Explore</button>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n</div>',
      css: 'body { font-family: Arial, sans-serif; padding: 24px; background: #f3f6fb; }\\n.container { max-width: 700px; margin: auto; }\\n.row { display: flex; gap: 16px; }\\n.col { flex: 1; }\\n.card { background: white; border: 1px solid #d8e1ec; border-radius: 10px; }\\n.card-body { padding: 20px; }\\n.btn { background: #2456a6; color: white; border: 0; padding: 10px 16px; border-radius: 7px; }',
      js: '// Later, try making the Explore button respond to a click.'
    },
    jquery: {
      html: '<h2 id="score">Score: 82/3</h2>\\n<button id="add-run">Add a run</button>',
      css: 'body { font-family: Arial, sans-serif; padding: 24px; }\\nbutton { padding: 10px 14px; border: 0; border-radius: 7px; background: #2456a6; color: white; }',
      js: '// jQuery lesson: the real course example uses $(selector).on("click", ...).\\n// This preview uses plain JavaScript so it works without loading an external library.\\ndocument.querySelector("#add-run").addEventListener("click", () => {\\n  document.querySelector("#score").textContent = "Score: 83/3";\\n});'
    },
    tailwind: {
      html: '<div class="bg-blue-700 text-white p-4 rounded-lg">\\n  <h2>My Tailwind card</h2>\\n  <p>Utility classes style this box.</p>\\n</div>',
      css: '.bg-blue-700 { background: #1d4ed8; }\\n.text-white { color: white; }\\n.p-4 { padding: 20px; }\\n.rounded-lg { border-radius: 12px; }\\nbody { font-family: Arial, sans-serif; padding: 24px; }',
      js: '// Change a class or add a new element to practise.'
    },
    php: {
      html: '<h2>PHP practice notes</h2>\\n<p>Write your PHP example in the HTML editor to keep a draft, then compare it with the lesson.</p>',
      css: 'body { font-family: Arial, sans-serif; padding: 24px; line-height: 1.6; }',
      js: '// PHP runs on a server. This browser preview cannot execute PHP code.'
    },
    mysql: {
      html: '<h2>SQL practice notes</h2>\\n<p>Write and review your SQL query in the HTML editor. This preview does not connect to a database.</p>',
      css: 'body { font-family: Arial, sans-serif; padding: 24px; line-height: 1.6; }',
      js: '// MySQL queries need a database server; they are not executed in this browser preview.'
    }
  };

  function createLessonWorkspace(lesson) {
    const lessonId = lesson.id || 'lesson';
    if (lesson.querySelector('.lesson-practice')) return;
    const starter = lessonStarters[lessonId] || lessonStarters.html;
    const workspace = document.createElement('section');
    workspace.className = 'lesson-practice';
    workspace.setAttribute('aria-label', 'Lesson coding practice');
    workspace.innerHTML = `
      <div class="practice-heading">
        <div><span class="practice-eyebrow">YOUR TURN · HANDS-ON PRACTICE</span><h3>Ab khud code likho</h3><p>Code change karo, Run dabao aur apna result dekho.</p></div>
        <span class="practice-level">PRACTICE</span>
      </div>
      <div class="practice-workspace">
        <div class="practice-editor-panel">
          <div class="practice-tabs" role="tablist" aria-label="Code language">
            <button type="button" class="practice-tab active" data-language="html" role="tab" aria-selected="true">HTML</button>
            <button type="button" class="practice-tab" data-language="css" role="tab" aria-selected="false">CSS</button>
            <button type="button" class="practice-tab" data-language="js" role="tab" aria-selected="false">JavaScript</button>
          </div>
          <label class="practice-editor-label" data-editor-label for="practice-html-${lessonId}">index.html</label>
          <textarea class="practice-code" data-code="html" id="practice-html-${lessonId}" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="HTML code editor"></textarea>
          <textarea class="practice-code" data-code="css" hidden spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="CSS code editor"></textarea>
          <textarea class="practice-code" data-code="js" hidden spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="JavaScript code editor"></textarea>
          <div class="practice-actions"><button type="button" class="practice-run">▶ Run code</button><button type="button" class="practice-reset">Reset</button><span class="practice-save-status" aria-live="polite">Draft stays on this device</span></div>
        </div>
        <div class="practice-preview-panel">
          <div class="practice-preview-head"><span>LIVE PREVIEW</span><span class="practice-preview-status">Ready</span></div>
          <iframe class="practice-preview" title="Lesson code output" sandbox="allow-scripts"></iframe>
        </div>
      </div>
      <p class="practice-note"><strong>Note:</strong> Your draft is saved in this browser. PHP and MySQL need a server/database, so they are not executed in this front-end preview.</p>`;
    const lessonLearning = {
      html: { goals: ['Page structure aur basic HTML tags samajhna', 'Headings, paragraphs aur buttons ka farq pehchanna', 'Opening aur closing tags sahi likhna'], task: 'Ek mini introduction page banao jismein apna title, ek paragraph aur ek button ho.' },
      css: { goals: ['CSS selector, property aur value samajhna', 'Text colour, background aur spacing change karna', 'Ek simple card ko readable banana'], task: 'Profile card ka background, heading colour aur button style apni pasand se change karo.' },
      javascript: { goals: ['let variable mein value rakhna', 'Click event handle karna', 'DOM text ko JavaScript se update karna'], task: 'Score ko 82 se start karo aur button click par har baar 1 run add karo.' },
      bootstrap: { goals: ['Container, row aur column ka role samajhna', 'Bootstrap-style card structure banana', 'Layout ko small screens ke liye flexible rakhna'], task: 'Ek course card banao jismein course title, short description aur button ho.' },
      jquery: { goals: ['jQuery selector ka idea samajhna', 'Click event ka pattern pehchanna', 'Element ka text update karna'], task: 'Button click hone par score text ko 82/3 se 83/3 mein badlo. Preview mein plain JavaScript equivalent diya hai; lesson ka jQuery syntax alag se samjho.' },
      tailwind: { goals: ['Utility-first CSS ka concept samajhna', 'Background, text, padding aur radius utilities pehchanna', 'Classes combine karke component style karna'], task: 'Card ka background, padding aur corner radius change karke apna version banao.' },
      php: { goals: ['PHP opening aur closing tags pehchanna', 'Variable aur echo ka use samajhna', 'PHP server-side language hai yeh samajhna'], task: 'Lesson ke example ko apne variable name aur message ke saath dobara likho. Is browser preview mein PHP execute nahi hota.' },
      mysql: { goals: ['Table, column aur row ka farq samajhna', 'SELECT query ka basic structure parhna', 'Database query aur browser preview ka farq samajhna'], task: 'Students table se name aur course columns select karne ki SQL query likho. Is browser preview mein database query execute nahi hoti.' }
    };
    const learning = lessonLearning[lessonId];
    if (learning && !lesson.querySelector('.lesson-outcomes')) {
      const outcomes = document.createElement('section');
      outcomes.className = 'lesson-outcomes';
      outcomes.innerHTML = '<span class="outcomes-label">LESSON CHECKPOINT</span><h3>Is lesson ke baad tum kya kar paoge?</h3><ul>' + learning.goals.map(goal => '<li>' + goal + '</li>').join('') + '</ul><div class="outcomes-task"><strong>Practical task</strong><p>' + learning.task + '</p></div>';
      workspace.before(outcomes);
    }
    lesson.append(workspace);

    const editors = Object.fromEntries([...workspace.querySelectorAll('[data-code]')].map(el => [el.dataset.code, el]));
    const storageKey = 'eduvista-practice-' + lessonId;
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(storageKey) || 'null'); } catch (_) {}
    Object.keys(editors).forEach(language => {
      editors[language].value = saved?.[language] ?? starter[language];
      editors[language].addEventListener('input', () => {
        try {
          const draft = Object.fromEntries(Object.entries(editors).map(([key, el]) => [key, el.value]));
          localStorage.setItem(storageKey, JSON.stringify(draft));
          workspace.querySelector('.practice-save-status').textContent = 'Draft saved on this device';
        } catch (_) {
          workspace.querySelector('.practice-save-status').textContent = 'Draft saving unavailable';
        }
      });
    });

    const labels = {html:'index.html',css:'styles.css',js:'script.js'};
    workspace.querySelectorAll('.practice-tab').forEach(tab => tab.addEventListener('click', () => {
      workspace.querySelectorAll('.practice-tab').forEach(item => {
        const active = item === tab;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      Object.entries(editors).forEach(([language, editor]) => { editor.hidden = language !== tab.dataset.language; });
      workspace.querySelector('.practice-editor-label').textContent = labels[tab.dataset.language];
      editors[tab.dataset.language].focus();
    }));

    const run = () => {
      const frame = workspace.querySelector('.practice-preview');
      const safeHtml = editors.html.value;
      const safeCss = editors.css.value.split('</style').join('<' + '\\' + '/style');
      const safeJs = editors.js.value.split('</script').join('<' + '\\' + '/script');
      frame.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:Arial,sans-serif;padding:16px;color:#172536}'+safeCss+'</style></head><body>'+safeHtml+'<script>'+safeJs+'</script></body></html>';
      workspace.querySelector('.practice-preview-status').textContent = 'Preview updated';
    };
    workspace.querySelector('.practice-run').addEventListener('click', run);
    workspace.querySelector('.practice-reset').addEventListener('click', () => {
      Object.keys(editors).forEach(language => { editors[language].value = starter[language]; });
      try { localStorage.removeItem(storageKey); } catch (_) {}
      workspace.querySelector('.practice-save-status').textContent = 'Starter code restored';
      run();
    });
    run();
  }

  document.querySelectorAll('.lesson-article, .topic-lesson').forEach(createLessonWorkspace);
});
