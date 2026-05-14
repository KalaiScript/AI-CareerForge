const startButton = document.getElementById('startButton');
const restartButton = document.getElementById('restartButton');
const formSection = document.getElementById('formSection');
const resultSection = document.getElementById('resultSection');
const assessmentForm = document.getElementById('assessmentForm');
const overallScoreEl = document.getElementById('overallScore');
const scoreLabelEl = document.getElementById('scoreLabel');
const techScoreEl = document.getElementById('techScore');
const resumeScoreEl = document.getElementById('resumeScore');
const commScoreEl = document.getElementById('commScore');
const portfolioScoreEl = document.getElementById('portfolioScore');
const feedbackCards = document.getElementById('feedbackCards');

const feedbackMap = {
  technical: {
    title: 'Technical Confidence',
    advice: [
      'Practice one timed coding problem daily and review standard algorithm patterns.',
      'Focus on problem-solving structure: clarify requirements, choose a strategy, then code clearly.',
    ],
  },
  resume: {
    title: 'Resume Impact',
    advice: [
      'Add measurable results, metrics, and clear outcomes to each project bullet point.',
      'Keep the top of your resume scannable with a strong summary and skill section.',
    ],
  },
  communication: {
    title: 'Communication Strength',
    advice: [
      'Practice explaining one project story in 3 minutes with problem, action, and result.',
      'Record yourself answering common interview prompts and refine for clarity.',
    ],
  },
  portfolio: {
    title: 'Portfolio Readiness',
    advice: [
      'Publish at least one project with a live demo, source code, and clear readme.',
      'Highlight the technologies used, your role, and the real-world problem solved.',
    ],
  },
};

const labels = [
  { max: 40, text: 'Beginner' },
  { max: 70, text: 'Intermediate' },
  { max: 100, text: 'Ready' },
];

startButton.addEventListener('click', () => {
  formSection.classList.remove('hidden');
  resultSection.classList.add('hidden');
  startButton.closest('.hero-card').scrollIntoView({ behavior: 'smooth' });
});

restartButton.addEventListener('click', () => {
  assessmentForm.reset();
  formSection.classList.remove('hidden');
  resultSection.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

assessmentForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const values = new FormData(assessmentForm);
  const techConfidence = Number(values.get('techConfidence'));
  const resumeQuality = Number(values.get('resumeQuality'));
  const communication = Number(values.get('communication'));
  const portfolio = Number(values.get('portfolio'));
  const practiceFrequency = Number(values.get('practiceFrequency'));
  const resumeMetrics = Number(values.get('resumeMetrics'));

  const techScore = Math.round(((techConfidence + practiceFrequency * 0.9) / 10) * 100 * 0.35);
  const resumeScore = Math.round(((resumeQuality + resumeMetrics) / 10) * 100 * 0.25);
  const commScore = Math.round((communication / 5) * 100 * 0.2);
  const portfolioScore = Math.round((portfolio / 5) * 100 * 0.2);

  const overallScore = Math.min(100, techScore + resumeScore + commScore + portfolioScore);

  const level = labels.find((item) => overallScore <= item.max).text;

  overallScoreEl.textContent = overallScore;
  scoreLabelEl.textContent = level;
  techScoreEl.textContent = `${Math.round((techScore / 35) * 100)}%`;
  resumeScoreEl.textContent = `${Math.round((resumeScore / 25) * 100)}%`;
  commScoreEl.textContent = `${Math.round((commScore / 20) * 100)}%`;
  portfolioScoreEl.textContent = `${Math.round((portfolioScore / 20) * 100)}%`;

  renderFeedback({
    technical: (techScore / 35) * 100,
    resume: (resumeScore / 25) * 100,
    communication: (commScore / 20) * 100,
    portfolio: (portfolioScore / 20) * 100,
  });

  formSection.classList.add('hidden');
  resultSection.classList.remove('hidden');
  resultSection.scrollIntoView({ behavior: 'smooth' });
});

function renderFeedback(scores) {
  feedbackCards.innerHTML = '';
  Object.entries(scores).forEach(([key, percent]) => {
    const card = document.createElement('article');
    card.classList.add('feedback-card');
    card.innerHTML = `
      <strong>${feedbackMap[key].title}</strong>
      <p>${feedbackMessage(key, percent)}</p>
    `;
    feedbackCards.appendChild(card);
  });
}

function feedbackMessage(area, percent) {
  const advice = feedbackMap[area].advice;
  if (percent <= 50) {
    return `${advice[0]} ${advice[1]}`;
  }
  if (percent <= 80) {
    return `${advice[0]} Focus on the next milestone to move from good to great.`;
  }
  return `Your ${feedbackMap[area].title.toLowerCase()} is strong. Keep practicing and keep your materials updated.`;
}
