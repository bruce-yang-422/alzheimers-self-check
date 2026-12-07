const assessment = document.querySelector('#assessment');
const results = document.querySelector('#results');
const form = document.querySelector('#check-form');
const field = document.querySelector('#question');
const feedback = document.querySelector('[data-form-feedback]');
const next = document.querySelector('[data-next]');
const back = document.querySelector('[data-back]');
const printButton = document.querySelector('[data-print-btn]');
const infoModal = document.querySelector('#info-modal');
const infoModalTitle = document.querySelector('[data-modal-title]');
const infoModalBody = document.querySelector('[data-modal-body]');
const entries = [...document.querySelectorAll('[data-entry]')];
const answers = new Map();
let path;
let position;
let activeEntry;
let activeModalKey = null;
let language = 'zh-Hant';

const message = key => messages[key][languageOrder.indexOf(language)];
const riskText = index => riskReportText[language][index];
const isTraditional = () => language === 'zh-Hant';
const content = (group, index, original) =>
  isTraditional() ? original : localizedContent[language][group].split('|')[index];
const healthSections = [...new Set(healthQuestions.map(question => question.section))];
const factors = [...new Set(healthQuestions.map(question => question.factor))];

const factorContext = {
  高血壓: ['中年高血壓與日後失智風險相關。管理血壓也有助於保護腦血管。', 'High blood pressure in midlife is associated with later dementia risk. Managing it also helps protect the brain’s blood vessels.'],
  體重管理: ['中年肥胖與日後失智風險相關。研究中的關聯會因年齡而異，本站不設定通用減重目標。', 'Obesity in midlife is associated with later dementia risk. The association varies by age; this questionnaire does not set a universal weight-loss target.'],
  身體活動: ['身體活動不足與失智風險較高相關。活動量可以依健康狀況逐步調整。', 'Physical inactivity is associated with a higher risk of dementia. You can build up activity gradually in a way that suits your health.'],
  空氣污染: ['長期暴露於空氣污染與失智風險較高相關。依空氣品質調整活動，可以減少部分暴露。', 'Long-term exposure to air pollution is associated with a higher risk of dementia. Checking air quality can help you limit some exposure.']
};

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function questionText(question) {
  if (isTraditional()) return question;
  const [kind, order] = [question.id[0], Number(question.id.slice(1)) - 1];
  const [categories, answerLabels, changes, ages, education, activityHelp] = localizedOptions[language];
  const translations = localizedQuestions[language];
  const group = 'ABC'.indexOf(kind);
  const choices = kind === 'A'
    ? [ages + '|' + answerLabels.split('|')[3], answerLabels, education + '|' + answerLabels.split('|')[3]][order]
    : kind === 'B' ? answerLabels : changes;
  const labels = choices.split('|');
  return {
    ...question,
    title: translations[group].split('|')[order],
    section: kind === 'A' ? message('background') : kind === 'C' ? message('period') : categories.split('|')[healthSections.indexOf(question.section)],
    topic: kind === 'C' ? translations[4].split('|')[order] : undefined,
    help: question.help ? activityHelp : undefined,
    options: question.options.map(([value], index) => [value, labels[index]])
  };
}

const staticMessages = {
  '.skip-link': 'skip',
  '.brand strong': 'site',
  '.site-nav a:nth-child(1)': 'use',
  '.site-nav a:nth-child(2)': 'care',
  '.site-nav a:nth-child(3)': 'sources',
  '.hero h1': 'site',
  '.subtitle': 'subtitle',
  '[data-privacy-text]': 'privacy',
  '#entry-title': 'choose',
  '[data-entry="concern"] strong': 'concern',
  '[data-entry="concern"] [data-entry-help]': 'concernHelp',
  '[data-entry="wellness"] strong': 'wellness',
  '[data-entry="wellness"] [data-entry-help]': 'wellnessHelp',
  '[data-entry-limit]': 'limit',
  '.intro h2': 'use',
  '[data-emergency-notice]': 'emergency',
  '[data-close-label]': 'close',
  '[data-back]': 'back',
  '[data-next]': 'next',
  '[data-result-title]': 'summary',
  '[data-result-disclaimer]': 'disclaimer',
  '[data-print-btn]': 'print',
  '[data-restart]': 'restart',
  '.wellness h2': 'care',
  '.evidence h2': 'sources',
  '[data-research-note]': 'researchNote',
  '[data-guide-link-title]': 'guideLinkTitle',
  '[data-guide-link-summary]': 'guideLinkSummary',
  '[data-faq-purpose]': 'faqPurpose',
  '[data-faq-scope]': 'faqScope',
  '[data-footer-site]': 'site',
  '[data-footer-guidance]': 'watchNote',
  '[data-footer-disclaimer]': 'disclaimer',
  '[data-modal-close-label]': 'closeDialog'
};

const staticContent = [
  [...document.querySelectorAll('.step-grid h3, .step-grid p')],
  [...document.querySelectorAll('.wellness-grid h3, .wellness-grid p')],
  [
    document.querySelector('[data-evidence-lead]'),
    ...document.querySelectorAll('.source-list a'),
    ...document.querySelectorAll('.footer-links [data-modal]')
  ]
];

const staticNodes = Object.entries(staticMessages).map(([selector, key]) => [document.querySelector(selector), key]);
const sourceMarkup = new Map([...staticNodes.map(([node]) => node), ...staticContent.flat()].map(node => [node, node.innerHTML]));

function setLanguage(value) {
  language = languageOrder.includes(value) ? value : 'zh-Hant';
  document.documentElement.lang = language;
  document.querySelector('#language').value = language;
  document.title = isTraditional() ? '阿茲海默症自我檢測｜Alzheimer’s Self-Check' : message('site');
  document.querySelector('meta[name="description"]').content = message('subtitle');
  document.querySelector('.brand').setAttribute('aria-label', message('home'));
  document.querySelector('.site-nav').setAttribute('aria-label', message('home'));
  document.querySelector('.english-title').hidden = !isTraditional();
  document.querySelector('.brand small').hidden = !isTraditional();
  document.querySelector('[data-footer-en]').hidden = !isTraditional();

  for (const [node, key] of staticNodes) {
    if (!node) continue;
    if (isTraditional()) node.innerHTML = sourceMarkup.get(node);
    else node.textContent = message(key);
  }

  staticContent.forEach((nodes, group) => nodes.forEach((node, index) => {
    if (!node) return;
    if (isTraditional()) node.innerHTML = sourceMarkup.get(node);
    else node.textContent = content(group, index);
  }));

  document.querySelectorAll('[data-risk-copy]').forEach(node => {
    node.textContent = riskText(Number(node.dataset.riskCopy));
  });
  document.querySelector('#dementia-faq-title').textContent = riskText(6);
  document.querySelector('.modal-icon-close')?.setAttribute('aria-label', message('closeDialog'));
  if (infoModal?.open && activeModalKey) {
    renderInfoModal(activeModalKey);
  }
  if (!feedback.hidden) {
    feedback.textContent = message('selectOption');
  }
}

function renderInfoModal(key) {
  const doc = legalDocuments[language]?.[key] ?? legalDocuments['zh-Hant'][key];
  if (!doc || !infoModal) return;
  activeModalKey = key;
  infoModalTitle.textContent = doc.title;
  infoModalBody.innerHTML = doc.paragraphs.map(text => `<p>${escapeHtml(text)}</p>`).join('');
}

function openInfoModal(key) {
  renderInfoModal(key);
  if (typeof infoModal.showModal === 'function') {
    infoModal.showModal();
  } else {
    infoModal.setAttribute('open', '');
  }
}

function clearFeedback() {
  feedback.hidden = true;
  feedback.textContent = '';
}

function showStep(focus = true) {
  clearFeedback();
  back.disabled = position === 0;
  next.textContent = message(position === path.length - 1 ? 'result' : 'next');
  document.querySelector('[data-assessment-title]').textContent =
    path === cognitiveQuestions ? message('concern') : message('wellness');
  document.querySelector('[data-step-label]').textContent = `${position + 1} / ${path.length}`;
  document.querySelector('[data-progress]').style.width = `${((position + 1) / path.length) * 100}%`;

  const question = questionText(path[position]);
  field.innerHTML = `<legend tabindex="-1"><small>${escapeHtml(question.section)}</small><span class="legend-text">${escapeHtml(question.title)}</span></legend>`;

  if (question.help) {
    const help = document.createElement('p');
    help.className = 'question-help';
    help.textContent = question.help;
    field.append(help);
  }

  const list = document.createElement('div');
  list.className = 'choice-list';

  question.options.forEach(([value, label]) => {
    const choice = document.createElement('label');
    choice.className = 'choice';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'answer';
    radio.value = value;
    radio.checked = answers.get(question.id) === value;
    const text = document.createElement('span');
    text.className = 'choice-label';
    text.textContent = label;
    choice.append(radio, text);
    list.append(choice);
  });

  field.append(list);

  if (focus) {
    assessment.scrollIntoView({ behavior: 'smooth', block: 'start' });
    field.querySelector('legend').focus({ preventScroll: true });
  }
}

function start(entry) {
  answers.clear();
  activeEntry = entry;
  path = entry.dataset.entry === 'concern' ? cognitiveQuestions : [...backgroundQuestions, ...healthQuestions];
  position = 0;
  results.hidden = true;
  assessment.hidden = false;
  showStep();
}

function returnToEntries() {
  answers.clear();
  clearFeedback();
  field.replaceChildren();
  assessment.hidden = true;
  results.hidden = true;
  if (activeEntry) {
    activeEntry.scrollIntoView({ behavior: 'smooth', block: 'center' });
    activeEntry.focus({ preventScroll: true });
  }
}

function advanceStep() {
  if (!field.querySelector('input:checked')) {
    feedback.textContent = message('selectOption');
    feedback.hidden = false;
    field.querySelector('input')?.focus();
    return;
  }

  clearFeedback();
  position++;
  if (position === path.length) renderResults();
  else showStep();
}

entries.forEach(button => button.addEventListener('click', () => start(button)));
document.querySelector('[data-restart]').addEventListener('click', returnToEntries);
document.querySelector('[data-close]').addEventListener('click', returnToEntries);
printButton.addEventListener('click', () => window.print());

form.addEventListener('submit', event => {
  event.preventDefault();
  advanceStep();
});

field.addEventListener('change', event => {
  answers.set(path[position].id, event.target.value);
  clearFeedback();
});

back.addEventListener('click', () => {
  if (position > 0) {
    position--;
    showStep();
  }
});

next.addEventListener('click', advanceStep);

function renderResults(focus = true) {
  const cognitive = path === cognitiveQuestions;
  const output = cognitive ? cognitiveReport() : healthReport();
  const resultHero = document.querySelector('[data-result-hero]');
  resultHero.dataset.priority = output.priorityKey;

  document.querySelector('[data-result-title]').textContent = cognitive ? message('summary') : riskText(13);
  document.querySelector('[data-result-level]').innerHTML = output.statusHtml;
  document.querySelector('[data-result-summary]').innerHTML = output.summaryHtml;
  document.querySelector('[data-result-cards]').innerHTML = output.cards;
  document.querySelector('[data-result-cards]').hidden = !output.cards;
  document.querySelector('[data-care-callout]').innerHTML = `<h3>${escapeHtml(output.action)}</h3><p>${output.note}</p>`;

  assessment.hidden = true;
  results.hidden = false;

  if (focus) {
    const heading = document.querySelector('[data-result-title]');
    heading.tabIndex = -1;
    results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    heading.focus({ preventScroll: true });
  }
}

function card(label, title, description, style = '', context = '') {
  return `<article class="result-card ${style}">
    <span class="result-card-badge">${escapeHtml(label)}</span>
    <h3>${escapeHtml(title)}</h3>
    ${context ? `<p class="card-context">${escapeHtml(context)}</p>` : ''}
    <p class="card-advice">${escapeHtml(description)}</p>
  </article>`;
}

function healthReport() {
  const groups = new Map();
  for (const question of healthQuestions) {
    if (!groups.has(question.factor)) groups.set(question.factor, []);
    groups.get(question.factor).push(question);
  }

  const attention = [];
  const unknown = [];
  let unreported = 0;
  const areas = new Map();

  for (const [factor, questions] of groups) {
    const responses = questions.map(question => answers.get(question.id));
    const area = questions[0].section;
    const totals = areas.get(area) ?? { attention: 0, confirmed: 0 };
    areas.set(area, totals);

    if (responses.includes('yes')) {
      attention.push(factor);
      totals.attention++;
      totals.confirmed++;
    } else if (responses.includes('unknown')) {
      unknown.push(factor);
    } else if (responses.every(response => response === 'no')) {
      totals.confirmed++;
    } else if (factor !== '認知活動') {
      unreported++;
    }
  }

  const domainChips = [...areas].map(([area, count]) => {
    const label = isTraditional() ? area : localizedOptions[language][0].split('|')[healthSections.indexOf(area)];
    const status = count.confirmed
      ? `${count.attention}/${count.confirmed} ${content(3, 9, '項需關注')}`
      : content(3, 8, '尚無可統計回答');
    return `<span class="domain-chip"><strong>${escapeHtml(label)}</strong> · ${escapeHtml(status)}</span>`;
  }).join('');

  const [age, family, education] = backgroundQuestions.map(question =>
    questionText(question).options.find(([value]) => value === answers.get(question.id))?.[1] ?? '—');
  const factorLabel = factor => isTraditional() ? factor : localizedQuestions[language][3].split('|')[factors.indexOf(factor)];
  const advice = factor => isTraditional() ? recommendations[factor] : localizedTips[language].split('|')[factors.indexOf(factor)];
  const context = factor => {
    if (factor === '認知活動') return riskText(8);
    const specific = factorContext[factor];
    return specific?.[languageOrder.indexOf(language)] ?? riskText(7);
  };

  const flagged = attention.filter(factor => factor !== '認知活動').length;
  const unknownCount = unknown.filter(factor => factor !== '認知活動').length;
  const pending = unknownCount > 0 || unreported > 0;
  let priority = pending ? 4 : 1;
  if (flagged > 0) priority = flagged >= 3 ? 3 : 2;

  const priorityMap = { 1: 'low', 2: 'moderate', 3: 'high', 4: 'insufficient' };
  const chipStyleMap = { 1: 'low', 2: 'moderate', 3: 'high', 4: 'neutral' };
  const priorityKey = priorityMap[priority];

  const statusHtml = [
    `<span class="status-chip status-chip--${chipStyleMap[priority]}">${escapeHtml(riskText(0))}: ${escapeHtml(riskText(priority))}</span>`,
    `<span class="status-chip status-chip--neutral">${escapeHtml(message('health'))}: ${flagged}</span>`,
    `<span class="status-chip status-chip--neutral">${escapeHtml(message('unknown'))}: ${unknownCount}</span>`
  ].join('');

  const summaryHtml = `
    <div class="domain-chips">${domainChips}</div>
    <p class="result-summary-text">${escapeHtml(riskText(5))}</p>
  `;

  return {
    priorityKey,
    statusHtml,
    summaryHtml,
    cards: [
      card(
        message('background'),
        content(3, 0, '年齡與家族病史'),
        `${content(3, 1, '年齡')}: ${age} · ${content(3, 2, '家族病史')}: ${family} — ${content(3, 4, '年齡是重要的風險因素，良好的生活習慣無法完全抵銷年齡或遺傳因素的影響。')}`
      ),
      card(message('background'), content(3, 3, '教育程度'), education),
      ...attention.map(factor => card(message('health'), factorLabel(factor), advice(factor), 'priority', context(factor))),
      ...unknown.map(factor => card(message('unknown'), factorLabel(factor), content(3, 5, '如有疑慮，可和醫療專業人員確認。'), 'watch', context(factor)))
    ].join(''),
    action: riskText(6),
    note: `${escapeHtml(riskText(10))} <a href="https://doi.org/10.1016/S0140-6736(24)01296-0" target="_blank" rel="noopener noreferrer">Lancet Commission (2024) ↗</a>`
  };
}

function cognitiveReport() {
  const labels = Object.fromEntries(questionText(cognitiveQuestions[0]).options);
  const changes = cognitiveQuestions.filter(question => answers.get(question.id) !== 'none');
  const dailyImpact = ['sometimes', 'often', 'persistent'].includes(answers.get('C08'));
  const recurring = changes.some(question => ['often', 'persistent'].includes(answers.get(question.id)));
  const note = escapeHtml(message(dailyImpact ? 'impact' : recurring ? 'consult' : changes.length ? 'watchNote' : 'noneNote'));
  const priorityKey = dailyImpact || recurring ? 'high' : changes.length ? 'moderate' : 'low';

  return {
    priorityKey,
    statusHtml: `<span class="status-chip status-chip--${priorityKey}">${escapeHtml(message('cognition'))}</span>`,
    summaryHtml: `<p class="result-summary-text">${escapeHtml(content(3, 7, '以下整理您回報的變化及尚不確定的面向，可帶去門診討論。'))}</p>`,
    cards: changes.map(question => {
      const item = questionText(question);
      const val = answers.get(item.id);
      const style = ['often', 'persistent'].includes(val) ? 'priority' : 'watch';
      return card(labels[val], item.topic, item.title, style);
    }).join(''),
    action: message(dailyImpact || recurring ? 'consult' : 'use'),
    note
  };
}

document.querySelectorAll('[data-modal]').forEach(button => {
  button.addEventListener('click', () => openInfoModal(button.dataset.modal));
});

document.querySelectorAll('[data-modal-close]').forEach(button => {
  button.addEventListener('click', () => infoModal?.close());
});

infoModal?.addEventListener('click', event => {
  if (event.target === infoModal) infoModal.close();
});

infoModal?.addEventListener('close', () => {
  activeModalKey = null;
});

const languageSelect = document.querySelector('#language');
languageSelect.addEventListener('change', () => {
  setLanguage(languageSelect.value);
  if (!assessment.hidden) showStep(false);
  else if (!results.hidden) renderResults(false);
});

setLanguage('zh-Hant');
