import './style.css'
import chapters from './data/chapters.json'
import quizBank from './data/quizzes.json'

const app = document.querySelector('#app')

const state = {
  view: 'home',
  chapterId: null,
  quiz: null,
  result: null,
  reviewFilter: 'missed',
}

const icons = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10.5V20h14v-9.5M9 20v-6h6v6"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5z"/>',
  quiz: '<path d="M9 4h6l1 2h3v15H5V6h3z"/><path d="M9 12a3 3 0 1 1 4.8 2.4c-.9.6-1.8 1.1-1.8 2.1"/><path d="M12 19h.01"/>',
  spark: '<path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1-4.1-1.4 4.1-1.4z"/><path d="m18.5 15 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  layers: '<path d="m12 3-9 5 9 5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  close: '<path d="m7 7 10 10M17 7 7 17"/>',
  rotate: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  flag: '<path d="M5 21V4"/><path d="M5 5h11l-2 4 2 4H5"/>',
}

function icon(name, className = '') {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.spark}</svg>`
}

function chapterLabel(id) {
  const chapter = chapters.find((item) => item.id === Number(id))
  return chapter ? `Chapter ${chapter.id} · ${chapter.title}` : 'All chapters'
}

function getBestScores() {
  try {
    return JSON.parse(localStorage.getItem('python-prep-scores')) || {}
  } catch {
    return {}
  }
}

function storeBestScore(key, percentage) {
  const scores = getBestScores()
  scores[key] = Math.max(scores[key] || 0, percentage)
  localStorage.setItem('python-prep-scores', JSON.stringify(scores))
}

function shuffle(items) {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]]
  }
  return copy
}

function header(active = '') {
  return `
    <header class="site-header">
      <button class="brand" type="button" data-action="home" aria-label="Python Prep home">
        <span class="brand-mark">Py</span>
        <span>Python<span>Prep</span></span>
      </button>
      <nav class="main-nav" aria-label="Main navigation">
        <button class="nav-link ${active === 'learn' ? 'active' : ''}" type="button" data-action="learn">${icon('book')}<span>Learn</span></button>
        <button class="nav-link ${active === 'quiz' ? 'active' : ''}" type="button" data-action="quiz-select">${icon('quiz')}<span>Quiz</span></button>
      </nav>
    </header>
  `
}

function shell(content, active = '') {
  return `${header(active)}<main>${content}</main>${footer()}`
}

function footer() {
  return `
    <footer class="site-footer">
      <div><span class="brand-mark small">Py</span><span>PythonPrep</span></div>
      <p>Study companion based on Harris Wang's <em>Introduction to Computer Programming with Python</em>, Chapters 1–9.</p>
    </footer>
  `
}

function renderHome() {
  app.innerHTML = shell(`
    <section class="hero-section page-shell">
      <div class="hero-copy">
        <span class="eyebrow">Python exam preparation</span>
        <h1>Study Python with a clear plan.</h1>
        <p class="hero-text">Review the nine textbook chapters in focused notes, then check your understanding with chapter quizzes and a full-course test.</p>
        <div class="hero-actions">
          <button class="button primary" type="button" data-action="learn">${icon('book')} Start learning</button>
          <button class="button secondary" type="button" data-action="quiz-select">${icon('quiz')} Take a quiz</button>
        </div>
        <div class="hero-stats" aria-label="Course totals">
          <div><strong>9</strong><span>chapters</span></div>
          <div><strong>135</strong><span>practice questions</span></div>
          <div><strong>30</strong><span>mixed questions</span></div>
        </div>
      </div>
      <aside class="course-overview" aria-label="Course overview">
        <div class="overview-header"><span>Course overview</span><b>9 chapters</b></div>
        <ul>
          <li><span>01–02</span><div><b>Foundations and syntax</b><small>Computers, Python, values, and statements</small></div></li>
          <li><span>03–05</span><div><b>Core programming</b><small>Flow control, errors, collections, and files</small></div></li>
          <li><span>06–07</span><div><b>Program structure</b><small>Functions and object-oriented programming</small></div></li>
          <li><span>08–09</span><div><b>Applied Python</b><small>Modules, packages, and GUI applications</small></div></li>
        </ul>
        <div class="overview-footer"><span>Full-course practice</span><b>30 questions</b></div>
      </aside>
    </section>

    <section class="modes-section page-shell">
      <div class="section-heading centered">
        <span class="eyebrow">Study options</span>
        <h2>Choose how to study</h2>
        <p>Read the chapter notes or go straight to practice questions.</p>
      </div>
      <div class="mode-grid">
        <article class="mode-card learn-card">
          <div class="mode-icon">${icon('book')}</div>
          <h3>Learning room</h3>
          <p>Review concise chapter summaries, key distinctions, and common exam topics.</p>
          <ul>
            <li>${icon('check')} 9 chapter-by-chapter guides</li>
            <li>${icon('check')} 54 focused revision cards</li>
            <li>${icon('check')} Key distinctions and exam watch-outs</li>
          </ul>
          <button class="text-button" type="button" data-action="learn">Explore chapters</button>
        </article>
        <article class="mode-card quiz-card">
          <div class="mode-icon">${icon('target')}</div>
          <h3>Quiz arena</h3>
          <p>Take a 15-question chapter quiz or a balanced 30-question full-course quiz.</p>
          <ul>
            <li>${icon('check')} Instant score and percentage</li>
            <li>${icon('check')} Correct answers with explanations</li>
            <li>${icon('check')} Review only what you missed</li>
          </ul>
          <button class="text-button" type="button" data-action="quiz-select">Choose a quiz</button>
        </article>
      </div>
    </section>

    <section class="study-path-section">
      <div class="page-shell study-path">
        <div>
          <span class="eyebrow">Study process</span>
          <h2>A simple revision loop</h2>
          <p>Review the material, answer questions from memory, and revisit the concepts you missed.</p>
        </div>
        <ol>
          <li><span>1</span><div><b>Learn</b><small>Review focused chapter cards</small></div></li>
          <li><span>2</span><div><b>Practice</b><small>Answer exam-style questions</small></div></li>
          <li><span>3</span><div><b>Review</b><small>Study explanations for missed items</small></div></li>
        </ol>
      </div>
    </section>
  `)
}

function renderLearn() {
  app.innerHTML = shell(`
    <section class="page-hero compact page-shell">
      <div>
        <span class="eyebrow">Learning room</span>
        <h1>Review the course, chapter by chapter.</h1>
        <p>Choose a chapter to see its key concepts, important distinctions, and exam-focused notes.</p>
      </div>
    </section>
    <section class="chapter-section page-shell">
      <div class="section-row">
        <div><span class="section-kicker">Course map</span><h2>9 chapters · 54 study cards</h2></div>
        <p>Based on the textbook's learning objectives, chapter content, and summaries.</p>
      </div>
      <div class="chapter-grid">
        ${chapters.map((chapter) => chapterCard(chapter, 'learn')).join('')}
      </div>
    </section>
  `, 'learn')
}

function chapterCard(chapter, mode) {
  const scores = getBestScores()
  const score = scores[String(chapter.id)]
  const topicTags = chapter.topics.slice(0, 3).map((topic) => `<span>${topic}</span>`).join('')
  return `
    <article class="chapter-card chapter-${chapter.id}">
      <div class="chapter-card-top">
        <span class="chapter-index">${String(chapter.id).padStart(2, '0')}</span>
        <span class="question-count">${mode === 'quiz' ? '15 questions' : '6 study cards'}</span>
      </div>
      <h3>${chapter.title}</h3>
      <p>${chapter.kicker}</p>
      <div class="topic-tags">${topicTags}</div>
      ${mode === 'quiz' && score !== undefined ? `<div class="best-score">Best score <b>${score}%</b></div>` : ''}
      <button class="card-hit" type="button" data-action="${mode === 'learn' ? 'open-chapter' : 'start-quiz'}" data-id="${chapter.id}" aria-label="${mode === 'learn' ? 'Study' : 'Take quiz for'} Chapter ${chapter.id}: ${chapter.title}"></button>
      <span class="card-cta">${mode === 'learn' ? 'Open chapter' : 'Start quiz'}</span>
    </article>
  `
}

function renderChapter() {
  const chapter = chapters.find((item) => item.id === Number(state.chapterId))
  if (!chapter) {
    state.view = 'learn'
    render()
    return
  }

  app.innerHTML = shell(`
    <section class="chapter-detail-hero chapter-${chapter.id}" data-chapter="${String(chapter.id).padStart(2, '0')}">
      <div class="page-shell">
        <button class="back-link" type="button" data-action="learn">Back to all chapters</button>
        <div class="chapter-title-row">
          <span class="detail-number">${String(chapter.id).padStart(2, '0')}</span>
          <div>
            <span class="eyebrow">Chapter ${chapter.id}</span>
            <h1>${chapter.title}</h1>
            <p>${chapter.summary}</p>
          </div>
        </div>
        <div class="topic-tags large">${chapter.topics.map((topic) => `<span>${topic}</span>`).join('')}</div>
      </div>
    </section>
    <section class="detail-body page-shell">
      <aside class="objective-panel">
        <span class="section-kicker">After this chapter</span>
        <h2>You should be able to</h2>
        <ul>${chapter.objectives.map((objective) => `<li>${icon('check')}<span>${objective}</span></li>`).join('')}</ul>
        <button class="button primary full" type="button" data-action="start-quiz" data-id="${chapter.id}">${icon('quiz')} Take chapter quiz</button>
      </aside>
      <div class="study-content">
        <div class="section-row tight">
          <div><span class="section-kicker">Revision deck</span><h2>What to know for the exam</h2></div>
          <span class="card-total">${chapter.cards.length} cards</span>
        </div>
        <div class="study-card-grid">
          ${chapter.cards.map((card, index) => `
            <article class="study-card">
              <div class="study-card-head"><span>${card.label}</span><b>${String(index + 1).padStart(2, '0')}</b></div>
              <h3>${card.title}</h3>
              <p>${card.body}</p>
              <ul>${card.points.map((point) => `<li><span></span>${point}</li>`).join('')}</ul>
            </article>
          `).join('')}
        </div>
        <div class="chapter-quiz-cta">
          <div class="mode-icon">${icon('target')}</div>
          <div><span class="eyebrow">Ready to retrieve?</span><h2>Test Chapter ${chapter.id} in 15 questions.</h2><p>You'll get a score, correct answers, and a clear explanation for every miss.</p></div>
          <button class="button primary" type="button" data-action="start-quiz" data-id="${chapter.id}">Start chapter quiz</button>
        </div>
      </div>
    </section>
  `, 'learn')
}

function renderQuizSelect() {
  const scores = getBestScores()
  app.innerHTML = shell(`
    <section class="page-hero compact quiz-page-hero page-shell">
      <div>
        <span class="eyebrow">Quiz arena</span>
        <h1>Choose a quiz.</h1>
        <p>Choose one chapter for a focused check, or take the balanced all-chapters challenge.</p>
      </div>
      <div class="quiz-hero-badge" aria-hidden="true">${icon('target')}<span><b>135</b> questions</span></div>
    </section>
    <section class="quiz-select-section page-shell">
      <article class="all-quiz-card">
        <div>
          <span class="eyebrow">Full course challenge</span>
          <h2>All chapters quiz</h2>
          <p>A balanced 30-question mix covering all nine chapters. Ideal for a final revision check.</p>
          <div class="quiz-meta"><span>${icon('layers')} 9 chapters</span><span>${icon('quiz')} 30 questions</span><span>${icon('clock')} Untimed</span></div>
        </div>
        <div class="all-quiz-action">
          ${scores.all !== undefined ? `<span>Best score <b>${scores.all}%</b></span>` : '<span>Balanced coverage</span>'}
          <button class="button light" type="button" data-action="start-quiz" data-id="all">Start mixed quiz</button>
        </div>
      </article>
      <div class="section-row quiz-grid-heading">
        <div><span class="section-kicker">Focused practice</span><h2>Quiz by chapter</h2></div>
        <p>15 questions in every chapter quiz.</p>
      </div>
      <div class="chapter-grid quiz-grid">
        ${chapters.map((chapter) => chapterCard(chapter, 'quiz')).join('')}
      </div>
    </section>
  `, 'quiz')
}

function buildMixedQuiz() {
  const counts = shuffle(chapters.map((chapter) => chapter.id)).reduce((map, id, index) => {
    map[id] = index < 3 ? 4 : 3
    return map
  }, {})

  return shuffle(chapters.flatMap((chapter) =>
    shuffle(quizBank[String(chapter.id)])
      .slice(0, counts[chapter.id])
      .map((question) => ({ ...question, chapterId: chapter.id })),
  ))
}

function startQuiz(id) {
  const isMixed = id === 'all'
  const numericId = Number(id)
  const questions = isMixed
    ? buildMixedQuiz()
    : shuffle(quizBank[String(numericId)]).map((question) => ({ ...question, chapterId: numericId }))

  state.quiz = {
    id: isMixed ? 'all' : numericId,
    title: isMixed ? 'All Chapters Challenge' : chapterLabel(numericId),
    questions,
    answers: Array(questions.length).fill(null),
    current: 0,
  }
  state.result = null
  state.view = 'quiz'
  render()
}

function renderQuiz() {
  const quiz = state.quiz
  if (!quiz) {
    state.view = 'quiz-select'
    render()
    return
  }

  const question = quiz.questions[quiz.current]
  const answer = quiz.answers[quiz.current]
  const answeredCount = quiz.answers.filter((item) => item !== null).length
  const progress = ((quiz.current + 1) / quiz.questions.length) * 100

  app.innerHTML = `
    ${header('quiz')}
    <main class="quiz-workspace">
      <div class="quiz-topbar page-shell">
        <button class="back-link" type="button" data-action="confirm-quit">Exit quiz</button>
        <div><span>${quiz.id === 'all' ? 'Mixed quiz' : `Chapter ${quiz.id}`}</span><b>${quiz.title}</b></div>
        <span class="answered-count">${answeredCount}/${quiz.questions.length} answered</span>
      </div>
      <div class="progress-track"><span style="width:${progress}%"></span></div>
      <section class="question-shell page-shell">
        <aside class="question-map" aria-label="Question navigator">
          <span class="section-kicker">Questions</span>
          <div>
            ${quiz.questions.map((_, index) => `
              <button type="button" data-action="jump-question" data-id="${index}" class="${index === quiz.current ? 'current' : ''} ${quiz.answers[index] !== null ? 'answered' : ''}" aria-label="Question ${index + 1}${quiz.answers[index] !== null ? ', answered' : ''}">${index + 1}</button>
            `).join('')}
          </div>
          <p><span></span> Answered <i></i> Current</p>
        </aside>
        <div class="question-card">
          <div class="question-meta">
            <span>Question ${quiz.current + 1} of ${quiz.questions.length}</span>
            ${quiz.id === 'all' ? `<span>${chapterLabel(question.chapterId)}</span>` : '<span>Choose one answer</span>'}
          </div>
          <h1>${question.question}</h1>
          <fieldset class="answers-list">
            <legend class="sr-only">Answer choices</legend>
            ${question.options.map((option, index) => `
              <label class="answer-option ${answer === index ? 'selected' : ''}">
                <input type="radio" name="answer" value="${index}" ${answer === index ? 'checked' : ''}>
                <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                <span>${option}</span>
                <i>${icon('check')}</i>
              </label>
            `).join('')}
          </fieldset>
          <div class="question-actions">
            <button class="button secondary" type="button" data-action="previous-question" ${quiz.current === 0 ? 'disabled' : ''}>Previous</button>
            ${quiz.current === quiz.questions.length - 1
              ? '<button class="button primary" type="button" data-action="submit-quiz">Finish quiz</button>'
              : '<button class="button primary" type="button" data-action="next-question">Next question</button>'}
          </div>
        </div>
      </section>
    </main>
  `
}

function submitQuiz() {
  const quiz = state.quiz
  const review = quiz.questions.map((question, index) => ({
    ...question,
    selected: quiz.answers[index],
    isCorrect: quiz.answers[index] === question.answer,
  }))
  const correct = review.filter((item) => item.isCorrect).length
  const unanswered = review.filter((item) => item.selected === null).length
  const percentage = Math.round((correct / quiz.questions.length) * 100)

  state.result = { correct, unanswered, percentage, review }
  state.reviewFilter = 'missed'
  storeBestScore(String(quiz.id), percentage)
  state.view = 'results'
  render()
}

function resultMessage(percentage) {
  if (percentage >= 90) return ['Excellent work', 'You have a strong command of this material. Review the small gaps, then keep the knowledge fresh.']
  if (percentage >= 75) return ['Solid progress', 'Your foundation is strong. Review the missed explanations and retake the quiz when you are ready.']
  if (percentage >= 50) return ['Good first pass', 'You have the main shape of the material. Use the review below to target the concepts that need another look.']
  return ['Keep building', 'This score is a starting point, not a verdict. Return to the chapter cards, then try again with the missed ideas in mind.']
}

function renderResults() {
  const quiz = state.quiz
  const result = state.result
  if (!quiz || !result) {
    state.view = 'quiz-select'
    render()
    return
  }

  const [title, message] = resultMessage(result.percentage)
  const missed = result.review.filter((item) => !item.isCorrect)
  const visibleReview = state.reviewFilter === 'all' ? result.review : missed

  app.innerHTML = shell(`
    <section class="result-hero">
      <div class="page-shell result-summary">
        <div class="score-ring" style="--score:${result.percentage * 3.6}deg"><div><strong>${result.percentage}%</strong><span>Your score</span></div></div>
        <div class="result-copy">
          <span class="eyebrow">Quiz complete · ${quiz.title}</span>
          <h1>${title}</h1>
          <p>${message}</p>
          <div class="result-stats">
            <span class="correct">${icon('check')}<b>${result.correct}</b> correct</span>
            <span class="incorrect">${icon('close')}<b>${quiz.questions.length - result.correct}</b> missed</span>
            ${result.unanswered ? `<span>${icon('flag')}<b>${result.unanswered}</b> unanswered</span>` : ''}
          </div>
          <div class="result-actions">
            <button class="button primary" type="button" data-action="retake-quiz">${icon('rotate')} Retake quiz</button>
            <button class="button secondary" type="button" data-action="quiz-select">Choose another quiz</button>
          </div>
        </div>
      </div>
    </section>
    <section class="review-section page-shell">
      <div class="review-heading">
        <div><span class="section-kicker">Answer review</span><h2>Turn every miss into a memory.</h2><p>Compare your choice with the correct answer and read the short explanation.</p></div>
        <div class="filter-tabs" role="group" aria-label="Review filter">
          <button type="button" data-action="review-filter" data-id="missed" class="${state.reviewFilter === 'missed' ? 'active' : ''}">Missed (${missed.length})</button>
          <button type="button" data-action="review-filter" data-id="all" class="${state.reviewFilter === 'all' ? 'active' : ''}">All (${result.review.length})</button>
        </div>
      </div>
      <div class="review-list">
        ${visibleReview.length ? visibleReview.map((item) => reviewCard(item, result.review.indexOf(item) + 1)).join('') : `
          <div class="perfect-card">${icon('spark')}<h3>No missed questions</h3><p>Perfect score. Open the full review if you want to revisit every explanation.</p></div>
        `}
      </div>
    </section>
  `, 'quiz')
}

function reviewCard(item, questionNumber) {
  const selectedText = item.selected === null ? 'No answer selected' : item.options[item.selected]
  const correctText = item.options[item.answer]
  return `
    <article class="review-card ${item.isCorrect ? 'is-correct' : 'is-wrong'}">
      <div class="review-status">${item.isCorrect ? icon('check') : icon('close')}</div>
      <div class="review-content">
        <div class="review-meta"><span>Question ${questionNumber}</span><span>${chapterLabel(item.chapterId)}</span></div>
        <h3>${item.question}</h3>
        ${!item.isCorrect ? `<p class="your-answer"><b>Your answer:</b> ${selectedText}</p>` : ''}
        <p class="correct-answer"><b>Correct answer:</b> ${correctText}</p>
        <div class="explanation"><span>Why</span><p>${item.explanation}</p></div>
      </div>
    </article>
  `
}

function navigate(view) {
  state.view = view
  render()
}

function render() {
  if (state.view === 'home') renderHome()
  if (state.view === 'learn') renderLearn()
  if (state.view === 'chapter') renderChapter()
  if (state.view === 'quiz-select') renderQuizSelect()
  if (state.view === 'quiz') renderQuiz()
  if (state.view === 'results') renderResults()
  window.scrollTo({ top: 0, behavior: 'auto' })
}

app.addEventListener('click', (event) => {
  const control = event.target.closest('[data-action]')
  if (!control) return

  const action = control.dataset.action
  const id = control.dataset.id

  if (action === 'home') navigate('home')
  if (action === 'learn') navigate('learn')
  if (action === 'quiz-select') navigate('quiz-select')
  if (action === 'open-chapter') {
    state.chapterId = Number(id)
    navigate('chapter')
  }
  if (action === 'start-quiz') startQuiz(id)
  if (action === 'jump-question') {
    state.quiz.current = Number(id)
    render()
  }
  if (action === 'previous-question' && state.quiz.current > 0) {
    state.quiz.current -= 1
    render()
  }
  if (action === 'next-question' && state.quiz.current < state.quiz.questions.length - 1) {
    state.quiz.current += 1
    render()
  }
  if (action === 'submit-quiz') submitQuiz()
  if (action === 'confirm-quit') {
    const answered = state.quiz.answers.some((answer) => answer !== null)
    if (!answered || window.confirm('Exit this quiz? Your current answers will not be saved.')) navigate('quiz-select')
  }
  if (action === 'retake-quiz') startQuiz(String(state.quiz.id))
  if (action === 'review-filter') {
    state.reviewFilter = id
    render()
  }
})

app.addEventListener('change', (event) => {
  if (event.target.name !== 'answer' || !state.quiz) return
  state.quiz.answers[state.quiz.current] = Number(event.target.value)
  renderQuiz()
})

render()
