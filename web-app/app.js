import { domains, coreQuestions } from "./question-bank.js";
import { lessons, securityPlusDomains } from "./study-content.js";
import { generateCcQuestions, generateSecurityPlusQuestions } from "./question-generator.js";

const EXAM_PASS_PERCENT = 80;
const EXAM_MIN_DURATION_MS = 60 * 60 * 1000;
const EXAM_QUESTIONS_PER_HOUR = 100;
const ccQuestions = [...coreQuestions, ...generateCcQuestions()];
const securityPlusQuestions = generateSecurityPlusQuestions();
const app = document.querySelector("#app");
const pageLabel = document.querySelector("#page-label");
const themeSelect = document.querySelector("#theme-select");
const navButtons = [...document.querySelectorAll(".nav-link")];
const fallbackHistory = new Map();
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const state = {
  view: "home",
  course: "cc",
  mode: "practice",
  selectedDomain: "all",
  readingDomain: "principles",
  questionCount: 100,
  quiz: [],
  answers: [],
  revealed: new Set(),
  currentQuestion: 0,
  examDeadline: null,
  examTimerId: null,
  examExpired: false
};

function applyTheme(preference) {
  const resolvedTheme = preference === "system"
    ? (systemTheme.matches ? "dark" : "light")
    : preference;
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.dataset.themePreference = preference;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content",
    resolvedTheme === "dark" ? "#111827" : "#f5f7fb"
  );
  if (themeSelect && themeSelect.value !== preference) themeSelect.value = preference;
}

function setThemePreference(preference) {
  applyTheme(preference);
  try {
    if (preference === "system") localStorage.removeItem("cc-ready-theme");
    else localStorage.setItem("cc-ready-theme", preference);
  } catch (error) {
    console.warn("Unable to save the color theme preference; it will apply for this visit.", error);
  }
}

themeSelect.addEventListener("change", (event) => {
  setThemePreference(event.target.value);
});

systemTheme.addEventListener("change", () => {
  if (document.documentElement.dataset.themePreference === "system") {
    applyTheme("system");
  }
});

applyTheme(document.documentElement.dataset.themePreference || "system");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function explainIncorrectChoice(question, answerIndex) {
  const explanation = question.choiceExplanations?.[answerIndex];
  if (explanation) return explanation;
  return `${question.choices[answerIndex]} is a related but distinct concept and does not address the specific condition described. This question focuses on ${question.topic}; ${question.choices[question.answer]} is the best match because ${question.explanation}`;
}

function getCourseDomains() {
  return state.course === "cc" ? domains : securityPlusDomains;
}

function getCourseQuestions() {
  return state.course === "cc" ? ccQuestions : securityPlusQuestions;
}

function getCourseName() {
  return state.course === "cc" ? "CC" : "Security+";
}

function questionPool() {
  return state.selectedDomain === "all"
    ? getCourseQuestions()
    : getCourseQuestions().filter((question) => question.domain === state.selectedDomain);
}

function historyKeys() {
  const suffix = state.course;
  return {
    seen: `cc-ready-question-history-v1:${suffix}`,
    last: `cc-ready-last-set-v1:${suffix}`
  };
}

function readQuestionHistory(key) {
  try {
    const saved = localStorage.getItem(key);
    if (saved === null) return fallbackHistory.get(key) || [];
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) return parsed.filter((id) => typeof id === "string");
    console.warn(`Ignoring invalid question history in ${key}.`);
  } catch (error) {
    console.warn(`Unable to read saved question history in ${key}; this session will track it in memory.`, error);
  }
  return fallbackHistory.get(key) || [];
}

function writeQuestionHistory(key, values) {
  fallbackHistory.set(key, values);
  try {
    localStorage.setItem(key, JSON.stringify(values));
  } catch (error) {
    console.warn(`Unable to save question history in ${key}; question rotation will last for this session.`, error);
  }
}

function updateQuestionCount() {
  const countSelect = document.querySelector("#question-count");
  if (!countSelect) return;
  const available = questionPool().length;
  const options = [100, 150, 200].filter((count) => count <= available);
  if (!options.length && available) options.push(available);
  if (!available) {
    countSelect.innerHTML = `<option value="0">No questions available</option>`;
    countSelect.disabled = true;
    return;
  }
  const selected = options.includes(state.questionCount) ? state.questionCount : options[0];
  state.questionCount = selected;
  countSelect.innerHTML = options.map((count) =>
    `<option value="${count}" ${count === selected ? "selected" : ""}>${count} questions</option>`
  ).join("");
  countSelect.disabled = false;
}

function setActiveNav() {
  const activeView = state.view === "quiz" || state.view === "results"
    ? state.course === "cc" ? "home" : "secplus"
    : state.view;
  navButtons.forEach((button) => {
    const active = button.dataset.view === activeView;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}

function bindModes() {
  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      document.querySelectorAll("[data-mode]").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
    });
  });
}

function bindQuizSettings() {
  document.querySelector("#question-count")?.addEventListener("change", (event) => {
    state.questionCount = Number(event.target.value);
  });
  document.querySelector("#begin-quiz")?.addEventListener("click", beginQuiz);
  updateQuestionCount();
}

function renderHome() {
  clearExamTimer();
  state.view = "home";
  state.course = "cc";
  state.selectedDomain = "all";
  state.questionCount = 100;
  state.mode = "practice";
  pageLabel.textContent = "Overview";
  setActiveNav();
  app.innerHTML = `
    <section class="welcome-row">
      <div>
        <div class="eyebrow"><span class="eyebrow-dot"></span> YOUR CC EXAM STUDY ROOM</div>
        <h1>Build confidence,<br><span>one concept at a time.</span></h1>
        <p class="welcome-copy">Study expanded lessons aligned to the five current exam domains, then practice with original questions and review answer explanations.</p>
        <div class="welcome-actions">
          <button class="button button-primary" id="start-study" type="button">Start a 100-question set <span aria-hidden="true">→</span></button>
          <button class="button button-quiet" data-open-reading type="button">Read the domains</button>
        </div>
      </div>
      <div class="hero-illustration" aria-hidden="true">
        <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
        <div class="hero-shield"><span>✓</span></div>
        <span class="float-label label-top">LEARN</span>
        <span class="float-label label-bottom">PRACTICE</span>
        <span class="float-dot dot-one"></span><span class="float-dot dot-two"></span>
      </div>
    </section>

    <section class="section-block">
      <div class="section-heading">
        <div><div class="eyebrow">YOUR STUDY PLAN</div><h2>Choose how to practice</h2></div>
        <span class="muted small">${ccQuestions.length.toLocaleString()} original question variations</span>
      </div>
      <div class="practice-panel">
        <div class="mode-options" role="group" aria-label="Practice mode">
          <button class="mode-card is-selected" data-mode="practice" type="button" aria-pressed="true">
            <span class="mode-icon practice-icon" aria-hidden="true">✦</span>
            <span><strong>Study mode</strong><small>Check each answer and see the explanation as you go.</small></span>
            <span class="mode-check" aria-hidden="true">✓</span>
          </button>
          <button class="mode-card" data-mode="exam" type="button" aria-pressed="false">
            <span class="mode-icon exam-icon" aria-hidden="true">◷</span>
            <span><strong>Exam mode</strong><small>Timed: 60 minutes per 100 questions. Unanswered questions auto-submit when time expires.</small></span>
            <span class="mode-check" aria-hidden="true">✓</span>
          </button>
        </div>
        <div class="practice-settings">
          <label class="setting-field">Study domain
            <select id="domain-select" aria-label="Select a study domain">
              <option value="all">All five domains</option>
              ${domains.map((domain) => `<option value="${domain.id}">${escapeHtml(domain.name)}</option>`).join("")}
            </select>
          </label>
          <label class="setting-field">Question set
            <select id="question-count" aria-label="Select the number of questions"></select>
          </label>
          <button class="button button-primary start-button" id="begin-quiz" type="button">Begin 100-question set <span aria-hidden="true">→</span></button>
        </div>
        <p class="question-bank-note">Questions are randomized; previous questions are avoided until the available pool has been used.</p>
      </div>
    </section>

    <section class="section-block domain-section">
      <div class="section-heading">
        <div><div class="eyebrow">THE EXAM BLUEPRINT</div><h2>Five domains. One strong foundation.</h2></div>
        <button class="text-button" data-open-reading type="button">Read domain content <span aria-hidden="true">→</span></button>
      </div>
      <div class="domain-grid">
        ${domains.map((domain, index) => `
          <button class="domain-card" data-read-domain="${domain.id}" type="button">
            <span class="domain-card-top"><span class="domain-number">${domain.number}</span><span class="domain-arrow" aria-hidden="true">↗</span></span>
            <strong>${escapeHtml(domain.name)}</strong>
            <span class="domain-card-summary">${escapeHtml(domain.summary)}</span>
            <span class="mini-progress"><span style="width:${Math.max(14, (index + 2) * 11)}%"></span></span>
            <span class="domain-card-foot">Read this domain <span aria-hidden="true">→</span></span>
          </button>
        `).join("")}
      </div>
    </section>
    <section class="advanced-promo">
      <div><div class="eyebrow">A SEPARATE CHALLENGE</div><h2>Ready for advanced Security+ practice?</h2><p>Switch to its own question bank and review areas inspired by the Security+ study notes in this repository.</p></div>
      <button class="button button-outline" id="open-security-plus" type="button">Explore Security+ <span aria-hidden="true">→</span></button>
    </section>
    <div class="disclaimer"><span aria-hidden="true">ⓘ</span> Independent study aid, not affiliated with ISC2. Questions are original practice questions, not official exam questions.</div>
  `;
  bindModes();
  document.querySelector("#domain-select").addEventListener("change", (event) => {
    state.selectedDomain = event.target.value;
    state.questionCount = 100;
    updateQuestionCount();
  });
  bindQuizSettings();
  document.querySelector("#start-study").addEventListener("click", () => {
    state.selectedDomain = "all";
    state.questionCount = 100;
    beginQuiz();
  });
  document.querySelectorAll("[data-open-reading]").forEach((button) =>
    button.addEventListener("click", () => renderReading())
  );
  document.querySelectorAll("[data-read-domain]").forEach((button) =>
    button.addEventListener("click", () => renderReading(button.dataset.readDomain))
  );
  document.querySelector("#open-security-plus").addEventListener("click", renderSecurityPlus);
}

function renderReading(domainId = state.readingDomain) {
  clearExamTimer();
  state.view = "reading";
  state.course = "cc";
  state.readingDomain = domains.some((domain) => domain.id === domainId) ? domainId : domains[0].id;
  pageLabel.textContent = "Read domains";
  setActiveNav();
  const domain = domains.find((item) => item.id === state.readingDomain);
  const sections = lessons[domain.id];
  app.innerHTML = `
    <section class="page-intro">
      <div class="eyebrow"><span class="eyebrow-dot"></span> READ & LEARN</div>
      <h1>Understand the five domains.</h1>
      <p class="welcome-copy">Build your foundation across the five current CC exam domains with expanded lessons, practical examples, and key takeaways.</p>
    </section>
    <div class="reading-layout">
      <nav class="reading-domain-nav" aria-label="Select a CC study domain">
        <div class="eyebrow">STUDY DOMAINS</div>
        ${domains.map((item) => `<button class="reading-domain-tab ${item.id === domain.id ? "is-selected" : ""}" data-reading-domain="${item.id}" type="button"><span>${item.number}</span>${escapeHtml(item.name)}</button>`).join("")}
      </nav>
      <article class="reading-content">
        <div class="reading-heading">
          <div class="domain-number">DOMAIN ${domain.number} · ${escapeHtml(domain.examWeight)} OF THE EXAM</div>
          <h2>${escapeHtml(domain.name)}</h2>
          <p>${escapeHtml(domain.summary)}</p>
          <div class="topic-list">${domain.topics.map((topic) => `<span>${escapeHtml(topic)}</span>`).join("")}</div>
        </div>
        ${sections.map((section) => `
          <section class="lesson-section">
            <h3>${escapeHtml(section.title)}</h3>
            ${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
            <ul>${section.takeaways.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>
          </section>
        `).join("")}
        <button class="button button-primary" id="practice-reading-domain" type="button">Practice ${escapeHtml(domain.shortName)} · 100 questions <span aria-hidden="true">→</span></button>
      </article>
    </div>
    <div class="disclaimer"><span aria-hidden="true">ⓘ</span> Independent study material aligned to the current CC exam outline, effective September 1, 2026. Use the <a href="https://www.isc2.org/certifications/cc/cc-certification-exam-outline" target="_blank" rel="noopener noreferrer">official ISC2 outline</a> for authoritative objectives and check legacy source notes against it.</div>
  `;
  document.querySelectorAll("[data-reading-domain]").forEach((button) =>
    button.addEventListener("click", () => renderReading(button.dataset.readingDomain))
  );
  document.querySelector("#practice-reading-domain").addEventListener("click", () => {
    state.course = "cc";
    state.selectedDomain = domain.id;
    state.questionCount = 100;
    state.mode = "practice";
    beginQuiz();
  });
}

function renderSecurityPlus() {
  clearExamTimer();
  state.view = "secplus";
  state.course = "security-plus";
  state.selectedDomain = "all";
  state.questionCount = 100;
  state.mode = "practice";
  pageLabel.textContent = "Security+ Advanced";
  setActiveNav();
  app.innerHTML = `
    <section class="page-intro">
      <div class="eyebrow"><span class="eyebrow-dot"></span> SEPARATE ADVANCED QUIZ</div>
      <h1>Go deeper with Security+.</h1>
      <p class="welcome-copy">Challenge yourself with original, scenario-based questions across advanced security topics. This quiz uses its own question pool and score breakdown, separate from your CC practice.</p>
    </section>
    <div class="security-plus-notice"><strong>About this question set</strong><p>Questions and explanations are included in this app and based on foundational Security+ study topics. The repository's source notes reference the older SY0-501 exam; these are original practice questions, not official CompTIA questions or a current exam blueprint. Check CompTIA's current objectives when preparing for its exam.</p></div>
    <section class="section-block">
      <div class="section-heading"><div><div class="eyebrow">ADVANCED PRACTICE</div><h2>${securityPlusQuestions.length.toLocaleString()} question variations</h2></div><span class="muted small">100 questions minimum per attempt</span></div>
      <div class="practice-panel">
        <div class="mode-options" role="group" aria-label="Security+ practice mode">
          <button class="mode-card is-selected" data-mode="practice" type="button" aria-pressed="true"><span class="mode-icon practice-icon" aria-hidden="true">✦</span><span><strong>Study mode</strong><small>Check answers and review explanations as you go.</small></span><span class="mode-check" aria-hidden="true">✓</span></button>
          <button class="mode-card" data-mode="exam" type="button" aria-pressed="false"><span class="mode-icon exam-icon" aria-hidden="true">◷</span><span><strong>Exam mode</strong><small>Timed: 60 minutes per 100 questions. Unanswered questions auto-submit when time expires.</small></span><span class="mode-check" aria-hidden="true">✓</span></button>
        </div>
        <div class="practice-settings">
          <label class="setting-field">Advanced topic
            <select id="domain-select" aria-label="Select an advanced Security+ topic"><option value="all">All advanced topics</option>${securityPlusDomains.map((domain) => `<option value="${domain.id}">${escapeHtml(domain.name)}</option>`).join("")}</select>
          </label>
          <label class="setting-field">Question set<select id="question-count" aria-label="Select the number of questions"></select></label>
          <button class="button button-primary start-button" id="begin-quiz" type="button">Begin 100-question set <span aria-hidden="true">→</span></button>
        </div>
        <p class="question-bank-note">Questions are randomized; previously used questions are avoided until the available pool has been used.</p>
      </div>
    </section>
    <section class="section-block domain-section">
      <div class="section-heading"><div><div class="eyebrow">TOPIC AREAS</div><h2>Five areas for advanced practice.</h2></div></div>
      <div class="domain-grid">${securityPlusDomains.map((domain) => `<article class="domain-card static-domain-card"><span class="domain-card-top"><span class="domain-number">${domain.number}</span><span class="question-count-badge">${securityPlusQuestions.filter((question) => question.domain === domain.id).length} questions</span></span><strong>${escapeHtml(domain.name)}</strong><span class="domain-card-summary">${escapeHtml(domain.summary)}</span><span class="topic-list">${domain.topics.map((topic) => `<span>${escapeHtml(topic)}</span>`).join("")}</span></article>`).join("")}</div>
    </section>
    <div class="disclaimer"><span aria-hidden="true">ⓘ</span> Separate, independent advanced Security+ practice. No official or memorized exam questions are included.</div>
  `;
  bindModes();
  document.querySelector("#domain-select").addEventListener("change", (event) => {
    state.selectedDomain = event.target.value;
    state.questionCount = 100;
    updateQuestionCount();
  });
  bindQuizSettings();
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function selectBalancedQuestions(candidates, count) {
  const grouped = new Map();
  candidates.forEach((question) => {
    const conceptId = question.conceptId || question.id;
    if (!grouped.has(conceptId)) grouped.set(conceptId, []);
    grouped.get(conceptId).push(question);
  });
  const groups = [...grouped.values()].map((group) => shuffle(group));
  const selected = [];
  while (selected.length < count) {
    let added = false;
    for (const group of shuffle(groups)) {
      if (!group.length) continue;
      selected.push(group.pop());
      added = true;
      if (selected.length === count) break;
    }
    if (!added) break;
  }
  return shuffle(selected);
}

function getExamDuration(questionCount) {
  return Math.max(
    EXAM_MIN_DURATION_MS,
    Math.round((questionCount / EXAM_QUESTIONS_PER_HOUR) * EXAM_MIN_DURATION_MS)
  );
}

function formatExamTime(milliseconds) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");
  return hours
    ? `${String(hours).padStart(2, "0")}:${formattedMinutes}:${formattedSeconds}`
    : `${formattedMinutes}:${formattedSeconds}`;
}

function clearExamTimer() {
  if (state.examTimerId !== null) {
    window.clearInterval(state.examTimerId);
    state.examTimerId = null;
  }
  state.examDeadline = null;
}

function updateExamTimer() {
  if (state.view !== "quiz" || state.mode !== "exam" || state.examDeadline === null) return;
  const remaining = state.examDeadline - Date.now();
  const timer = document.querySelector("#exam-timer");
  const timerContainer = document.querySelector("#exam-timer-container");
  if (timer) timer.textContent = formatExamTime(remaining);
  timerContainer?.classList.toggle("is-low", remaining <= 5 * 60 * 1000);
  if (remaining <= 0) {
    state.examExpired = true;
    renderResults();
  }
}

function beginQuiz() {
  const pool = questionPool();
  if (pool.length < 100) {
    console.error(`Cannot start a 100-question ${getCourseName()} set: only ${pool.length} questions are available.`);
    return;
  }
  const keys = historyKeys();
  const seen = new Set(readQuestionHistory(keys.seen));
  const lastSet = new Set(readQuestionHistory(keys.last));
  const unseen = pool.filter((question) => !seen.has(question.id));
  const candidates = unseen.length >= state.questionCount
    ? unseen
    : pool.filter((question) => !lastSet.has(question.id));
  if (candidates.length < state.questionCount) {
    console.error(`Cannot start a ${state.questionCount}-question set without repeating questions from the previous attempt.`);
    return;
  }
  state.quiz = selectBalancedQuestions(candidates, state.questionCount);
  state.answers = Array(state.quiz.length).fill(null);
  state.revealed = new Set();
  state.currentQuestion = 0;
  clearExamTimer();
  state.examExpired = false;
  if (state.mode === "exam") {
    state.examDeadline = Date.now() + getExamDuration(state.quiz.length);
  }
  const nextSeen = new Set([...seen, ...state.quiz.map((question) => question.id)]);
  writeQuestionHistory(keys.seen, [...nextSeen]);
  writeQuestionHistory(keys.last, state.quiz.map((question) => question.id));
  state.view = "quiz";
  pageLabel.textContent = `${getCourseName()} ${state.mode === "exam" ? "Exam mode" : "Study mode"}`;
  setActiveNav();
  renderQuiz();
  if (state.mode === "exam") {
    state.examTimerId = window.setInterval(updateExamTimer, 1000);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuiz() {
  const question = state.quiz[state.currentQuestion];
  if (!question) return state.course === "cc" ? renderHome() : renderSecurityPlus();
  const domain = getCourseDomains().find((item) => item.id === question.domain);
  const selectedAnswer = state.answers[state.currentQuestion];
  const isRevealed = state.revealed.has(state.currentQuestion);
  const answered = state.answers.filter((answer) => answer !== null).length;
  const progress = ((state.currentQuestion + 1) / state.quiz.length) * 100;
  const showFeedback = state.mode === "practice" && isRevealed;
  const selectedChoiceExplanation = showFeedback && selectedAnswer !== question.answer
    ? explainIncorrectChoice(question, selectedAnswer)
    : "";

  app.innerHTML = `
    <section class="quiz-top">
      <button class="back-link" id="exit-quiz" type="button"><span aria-hidden="true">←</span> Exit set</button>
      <div class="quiz-status">
        <span class="mode-pill">${state.course === "cc" ? "CC" : "SECURITY+ ADVANCED"} · ${state.mode === "exam" ? "EXAM MODE" : "STUDY MODE"}</span>
        ${state.mode === "exam" ? `
          <div class="exam-timer" id="exam-timer-container" role="timer" aria-label="Time remaining">
            <span>TIME LEFT</span><strong id="exam-timer">${formatExamTime(state.examDeadline - Date.now())}</strong>
          </div>
          <button class="button button-outline submit-exam-button" id="submit-exam" type="button">Submit exam</button>
        ` : ""}
      </div>
    </section>
    <div class="quiz-progress-row"><span>Question ${state.currentQuestion + 1} <span class="muted">of ${state.quiz.length}</span></span><span>${answered} answered</span></div>
    <div class="progress-track"><span style="width:${progress}%"></span></div>
    <section class="question-layout">
      <div class="question-main">
        <div class="question-meta"><span class="question-domain">${escapeHtml(domain.shortName)}</span><span>${escapeHtml(question.topic)}</span></div>
        <h1 class="question-title">${escapeHtml(question.prompt)}</h1>
        <fieldset class="answer-options" ${showFeedback ? "disabled" : ""}>
          <legend class="sr-only">Choose one answer</legend>
          ${question.choices.map((choice, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = showFeedback && index === question.answer;
            const isIncorrect = showFeedback && isSelected && index !== question.answer;
            return `<label class="answer-option ${isSelected ? "is-selected" : ""} ${isCorrect ? "is-correct" : ""} ${isIncorrect ? "is-incorrect" : ""}">
              <input type="radio" name="answer" value="${index}" ${isSelected ? "checked" : ""} ${showFeedback ? "disabled" : ""}>
              <span class="option-letter">${String.fromCharCode(65 + index)}</span>
              <span class="option-text">${escapeHtml(choice)}</span>
              ${isCorrect ? `<span class="option-result" aria-label="Correct answer">✓</span>` : ""}
              ${isIncorrect ? `<span class="option-result" aria-label="Your answer">×</span>` : ""}
            </label>`;
          }).join("")}
        </fieldset>
        ${showFeedback ? `
          <div class="answer-feedback ${selectedAnswer === question.answer ? "feedback-correct" : "feedback-incorrect"}" role="status">
            <div class="feedback-heading">${selectedAnswer === question.answer ? "That's right." : "Not quite. Review the answer below."}</div>
            <div class="feedback-answer"><span>Correct answer</span><strong>${escapeHtml(question.choices[question.answer])}</strong></div>
            ${selectedAnswer !== question.answer ? `<div class="feedback-reason"><strong>Why your answer doesn't fit</strong><p>${escapeHtml(selectedChoiceExplanation)}</p></div>` : `<div class="feedback-reason"><strong>Your answer matches</strong><p>You selected the best answer for the situation described.</p></div>`}
            <div class="feedback-reason"><strong>Why this is the best answer</strong><p>${escapeHtml(question.explanation)}</p></div>
          </div>
        ` : ""}
        <div class="quiz-controls">
          <button class="button button-quiet" id="previous-question" type="button" ${state.currentQuestion === 0 ? "disabled" : ""}>← Previous</button>
          <div class="control-right">
            ${state.mode === "practice" && !isRevealed
              ? `<button class="button button-outline" id="check-answer" type="button" ${selectedAnswer === null ? "disabled" : ""}>Submit answer</button>`
              : ""}
            ${state.currentQuestion < state.quiz.length - 1
              ? `<button class="button button-primary" id="next-question" type="button">${showFeedback || selectedAnswer !== null ? "Next question" : "Skip"} <span aria-hidden="true">→</span></button>`
              : `<button class="button button-primary" id="finish-quiz" type="button">${state.mode === "exam" ? "Submit exam" : "Finish set"} <span aria-hidden="true">✓</span></button>`}
          </div>
        </div>
      </div>
      <aside class="quiz-side-note">
        <span class="note-icon" aria-hidden="true">✦</span>
        <strong>${state.mode === "exam" ? "Trust what you know." : "Think it through."}</strong>
        <p>${state.mode === "exam" ? "Choose your best answer. The timer scales with set length, and unanswered questions are submitted when it expires." : "Look for the security principle behind the scenario. Check your answer when you are ready."}</p>
        <div class="side-domain-label">STUDY DOMAIN</div>
        <div class="side-domain-name">${escapeHtml(domain.name)}</div>
      </aside>
    </section>
  `;

  document.querySelector("#exit-quiz").addEventListener("click", () => state.course === "cc" ? renderHome() : renderSecurityPlus());
  document.querySelector("#previous-question").addEventListener("click", () => moveQuestion(-1));
  document.querySelectorAll('input[name="answer"]').forEach((input) => {
    input.addEventListener("change", (event) => {
      state.answers[state.currentQuestion] = Number(event.target.value);
      renderQuiz();
      const selectedInput = document.querySelector(`input[name="answer"][value="${event.target.value}"]`);
      selectedInput?.focus();
    });
  });
  document.querySelector("#check-answer")?.addEventListener("click", () => {
    state.revealed.add(state.currentQuestion);
    renderQuiz();
    document.querySelector(".answer-feedback")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  document.querySelector("#next-question")?.addEventListener("click", () => moveQuestion(1));
  document.querySelector("#submit-exam")?.addEventListener("click", submitExam);
  document.querySelector("#finish-quiz")?.addEventListener("click", finishQuiz);
}

function submitExam() {
  if (state.examDeadline !== null && Date.now() >= state.examDeadline) {
    state.examExpired = true;
    renderResults();
    return;
  }
  if (!window.confirm("Submit your exam now? Unanswered questions will count as incorrect.")) {
    updateExamTimer();
    return;
  }
  renderResults();
}

function finishQuiz() {
  if (state.mode === "exam") submitExam();
  else renderResults();
}

function moveQuestion(direction) {
  state.currentQuestion = Math.max(0, Math.min(state.quiz.length - 1, state.currentQuestion + direction));
  renderQuiz();
}

function renderResults() {
  clearExamTimer();
  state.view = "results";
  const courseName = getCourseName();
  const courseDomains = getCourseDomains();
  pageLabel.textContent = `${courseName} results`;
  const answered = state.answers.filter((answer) => answer !== null).length;
  const correct = state.answers.reduce((total, answer, index) => total + (answer === state.quiz[index].answer ? 1 : 0), 0);
  const percent = state.quiz.length ? Math.round((correct / state.quiz.length) * 100) : 0;
  const examPassed = state.mode === "exam" && percent >= EXAM_PASS_PERCENT;
  const domainCounts = new Map(courseDomains.map((domain) => [domain.id, { ...domain, total: 0, correct: 0 }]));
  state.quiz.forEach((question, index) => {
    const result = domainCounts.get(question.domain);
    if (!result) return;
    result.total += 1;
    if (state.answers[index] === question.answer) result.correct += 1;
  });
  const byDomain = [...domainCounts.values()];
  const needsReview = byDomain.filter((domain) => domain.total > 0).sort((a, b) =>
    (a.correct / a.total) - (b.correct / b.total)
  )[0];
  const encouragement = percent >= 80
    ? "Strong work. Keep your knowledge fresh with another domain or a full mixed set."
    : percent >= 60
      ? "Good progress. Review the explanations below and revisit the domains that need attention."
      : "This is a useful starting point. Review the explanations, then try a focused set.";
  setActiveNav();
  app.innerHTML = `
    <section class="results-hero">
      <div class="results-icon" aria-hidden="true">${percent >= 80 ? "✦" : "↗"}</div>
      <div class="eyebrow">${courseName === "CC" ? "CC SET COMPLETE" : "SECURITY+ ADVANCED SET COMPLETE"}</div>
      <h1>${percent >= 80 ? "Nicely done." : "Keep building."}</h1>
      ${state.mode === "exam" ? `<div class="exam-grade ${examPassed ? "is-pass" : "is-fail"}" role="status">${examPassed ? "PASS" : "NOT PASSED"} · ${EXAM_PASS_PERCENT}% required</div>` : ""}
      ${state.examExpired ? `<p class="exam-expired" role="status">Time expired. Your answers were submitted automatically.</p>` : ""}
      <p>${encouragement}</p>
    </section>
    <section class="results-grid">
      <div class="score-card">
        <div class="eyebrow">${state.mode === "exam" ? "YOUR EXAM SCORE" : "YOUR SCORE"}</div>
        <div class="score-number">${correct}<span>/${state.quiz.length}</span></div>
        <div class="score-percent">${percent}% correct</div>
        <div class="score-track"><span style="width:${percent}%"></span></div>
        <p>${state.mode === "exam" ? `Practice grading uses an ${EXAM_PASS_PERCENT}% passing score; this is not an official scaled exam score. ` : ""}${state.quiz.length - answered} unanswered ${state.quiz.length - answered === 1 ? "question" : "questions"} count as incorrect in your score.</p>
      </div>
      <div class="domain-results">
        <div class="eyebrow">PERFORMANCE BY DOMAIN</div>
        ${byDomain.map((domain) => {
          const ratio = domain.total ? Math.round((domain.correct / domain.total) * 100) : 0;
          return `<div class="domain-result-row">
            <div class="domain-result-label"><span>${escapeHtml(domain.shortName)}</span><span>${domain.total ? `${domain.correct}/${domain.total}` : "Not covered"}</span></div>
            <div class="result-track"><span style="width:${ratio}%"></span></div>
          </div>`;
        }).join("")}
        ${needsReview ? `<div class="review-tip"><strong>Next focus</strong><span>Revisit ${escapeHtml(needsReview.name)} (${needsReview.correct}/${needsReview.total}).</span></div>` : ""}
      </div>
    </section>
    <section class="section-block review-section">
      <div class="section-heading"><div><div class="eyebrow">LEARN FROM EVERY QUESTION</div><h2>Answer review</h2></div></div>
      <div class="review-list">
        ${state.quiz.map((question, index) => {
          const domain = courseDomains.find((item) => item.id === question.domain);
          const answer = state.answers[index];
          const correctAnswer = answer === question.answer;
          return `<article class="review-item">
            <div class="review-item-head">
              <span class="review-status ${correctAnswer ? "status-correct" : "status-incorrect"}">${answer === null ? "Unanswered" : correctAnswer ? "Correct" : "Review"}</span>
              <span class="review-domain">${escapeHtml(domain.shortName)} · ${escapeHtml(question.topic)}</span>
            </div>
            <h3>${escapeHtml(question.prompt)}</h3>
            <p class="your-answer">Your answer: <strong>${answer === null ? "Not answered" : escapeHtml(question.choices[answer])}</strong></p>
            ${!correctAnswer ? `<p class="correct-answer">Correct answer: <strong>${escapeHtml(question.choices[question.answer])}</strong></p>` : ""}
            ${!correctAnswer && answer !== null ? `<p class="review-explanation"><strong>Why your choice doesn't fit:</strong> ${escapeHtml(explainIncorrectChoice(question, answer))}</p>` : ""}
            <p class="review-explanation"><strong>Why this is the best answer:</strong> ${escapeHtml(question.explanation)}</p>
          </article>`;
        }).join("")}
      </div>
    </section>
    <div class="results-actions">
      <button class="button button-quiet" id="results-reading" type="button">${courseName === "CC" ? "Read the domains" : "Explore CC domains"}</button>
      <button class="button button-primary" id="try-again" type="button">Try another set <span aria-hidden="true">→</span></button>
    </div>
  `;
  document.querySelector("#results-reading").addEventListener("click", () =>
    courseName === "CC" ? renderReading() : renderHome()
  );
  document.querySelector("#try-again").addEventListener("click", () =>
    courseName === "CC" ? renderHome() : renderSecurityPlus()
  );
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.view === "reading") renderReading();
    else if (button.dataset.view === "secplus") renderSecurityPlus();
    else renderHome();
  });
});

renderHome();
