// Editable configuration for quick prototype iteration.
const CONFIG = {
  founderImagePath: "",
  loadingDelayMs: 1400,
  destinationUrls: {
    reading: "#reading-based-resources",
    structured: "#structured-learning-options",
    hybrid: "#full-experience",
    explore: "#see-whats-available"
  }
};

const CONTENT = {
  entryContent: {
    learner: {
      loadingCopy: "Building your personalized path...",
      resultTitle: "Here's where to start.",
      resultIntro: "Based on your answers, here's the path we'd recommend.",
      questionHelp: "Choose the answer that feels closest to what matters most right now."
    },
    guide: {
      loadingCopy: "Building a personalized path for your learner...",
      resultTitle: "Here's a path built for your learner.",
      resultIntro: "Based on your answers, here's where we'd suggest they begin.",
      questionHelp: "Choose the answer that best fits the learner you have in mind."
    }
  },
  questions: [
    {
      key: "goal",
      title: {
        learner: "What's your top learning goal right now?",
        guide: "What's the most important skill you want to build in your learner?"
      },
      answers: [
        { value: "career", label: "Get career-ready and land opportunities" },
        { value: "finance", label: "Take control of finances" },
        { value: "leadership", label: "Build confidence, character, and leadership" },
        { value: "mindset", label: "Develop better habits and a stronger mindset" },
        { value: "realworld", label: "Understand real-world skills school never taught" }
      ]
    },
    {
      key: "format",
      title: {
        learner: "How do you learn best?",
        guide: "How does your learner engage best?"
      },
      answers: [
        { value: "reading", label: "Reading and going at your own pace" },
        { value: "structured", label: "Structured lessons with projects and clear steps" },
        { value: "hybrid", label: "A mix of both — the full experience" },
        { value: "explore", label: "Not sure yet — show me what's available" }
      ]
    },
    {
      key: "stage",
      title: {
        learner: "Where are you right now?",
        guide: "Where is your learner right now?"
      },
      answers: [
        { value: "high-school", label: "In high school" },
        { value: "college", label: "In college or trade school" },
        { value: "graduated", label: "Recently graduated" },
        { value: "working", label: "Working and figuring it out" }
      ]
    }
  ],
  recommendationBlocks: {
    career: {
      learnerHeadline: "Get career ready and start building real momentum.",
      guideHeadline: "Help your learner build real momentum toward opportunities.",
      support:
        "This path is built for learners who want direction, confidence, and practical tools that help them move toward work, internships, college, and real-world opportunities.",
      modules: [
        "Career Readiness",
        "Communication Skills",
        "Social Media Awareness",
        "Financial Literacy"
      ],
      fit:
        "A strong next step for learners who want to become more prepared, present themselves well, and move toward real opportunities with more confidence."
    },
    finance: {
      learnerHeadline: "Start building real confidence with money.",
      guideHeadline: "Help your learner build real confidence with money.",
      support:
        "This path focuses on practical financial skills learners can actually use, from managing spending habits to understanding the basics of saving, planning, and decision-making.",
      modules: [
        "Financial Literacy",
        "Life Skills Foundations",
        "Goal Setting",
        "Decision Making"
      ],
      fit:
        "A strong fit for learners who need more confidence handling money and making practical everyday choices."
    },
    leadership: {
      learnerHeadline: "Build the confidence and character to lead well.",
      guideHeadline: "Help your learner grow in confidence, character, and leadership.",
      support:
        "This path is designed for learners who want to strengthen who they are, how they lead, and how they carry themselves in school, work, and everyday life.",
      modules: [
        "Character Development",
        "Leadership",
        "Communication Skills",
        "Conflict Resolution"
      ],
      fit:
        "A strong fit for learners who want to grow personally and become more confident, responsible, and dependable."
    },
    mindset: {
      learnerHeadline: "Build stronger habits and a mindset that moves you forward.",
      guideHeadline: "Help your learner build stronger habits and a healthier mindset.",
      support:
        "This path supports learners who need more structure, consistency, and self-discipline so they can make progress with more confidence and less overwhelm.",
      modules: [
        "Mindset Development",
        "Goal Setting",
        "Time Management",
        "Self Leadership"
      ],
      fit:
        "A strong next step for learners who want better habits, better discipline, and a stronger foundation for growth."
    },
    realworld: {
      learnerHeadline: "Start with the real-world skills school usually skips.",
      guideHeadline: "Give your learner a stronger foundation in the real-world skills school often skips.",
      support:
        "This path is for learners who want practical knowledge they can use in everyday life, beyond the classroom, from communication and money to self-management and future readiness.",
      modules: [
        "Life Skills Foundations",
        "Financial Literacy",
        "Communication Skills",
        "Career Readiness"
      ],
      fit:
        "A strong fit for learners who need practical, useful skills that connect more directly to real life."
    }
  },
  ctaBlocks: {
    reading: {
      title: "Start with flexible, self-paced learning.",
      copy:
        "Begin with resources and reading-based material that lets learners move at their own pace while building practical skills step by step.",
      button: "Explore Reading-Based Resources"
    },
    structured: {
      title: "Start with more structure and guided learning.",
      copy:
        "This path is best for learners who do well with clear steps, organized lessons, and more guided progress.",
      button: "Explore Structured Learning Options"
    },
    hybrid: {
      title: "Start with the full LifeSkills experience.",
      copy:
        "This path combines flexible learning with guided structure, giving learners a stronger all-around experience.",
      button: "Explore the Full Experience"
    },
    explore: {
      title: "Start by exploring what fits best.",
      copy:
        "Not every learner knows the right format yet. Start by exploring the available paths, then choose the option that feels like the best fit.",
      button: "See What's Available"
    }
  },
  contextNotes: {
    "high-school": "Recommended for learners who are starting early and building a strong foundation.",
    college: "Recommended for learners preparing for more independence and next-step decisions.",
    graduated: "Recommended for learners navigating the transition into real-world responsibility.",
    working: "Recommended for learners who want practical tools they can apply right now."
  }
};

const state = {
  entryType: "",
  goal: "",
  format: "",
  stage: "",
  resultState: null,
  stepIndex: -1
};

const screens = {
  intro: document.querySelector('[data-screen="intro"]'),
  question: document.querySelector('[data-screen="question"]'),
  loading: document.querySelector('[data-screen="loading"]'),
  result: document.querySelector('[data-screen="result"]')
};

const ui = {
  progress: document.querySelector("[data-progress]"),
  progressFill: document.querySelector("[data-progress-fill]"),
  progressCount: document.querySelector("[data-progress-count]"),
  questionTitle: document.querySelector("[data-question-title]"),
  questionHelp: document.querySelector("[data-question-help]"),
  answerList: document.querySelector("[data-answer-list]"),
  backButton: document.querySelector("[data-back-button]"),
  loadingCopy: document.querySelector("[data-loading-copy]"),
  resultTitle: document.querySelector("[data-result-title]"),
  resultIntro: document.querySelector("[data-result-intro]"),
  recommendationHeadline: document.querySelector("[data-recommendation-headline]"),
  recommendationSupport: document.querySelector("[data-recommendation-support]"),
  moduleList: document.querySelector("[data-module-list]"),
  fitCopy: document.querySelector("[data-fit-copy]"),
  contextNote: document.querySelector("[data-context-note]"),
  ctaTitle: document.querySelector("[data-cta-title]"),
  ctaCopy: document.querySelector("[data-cta-copy]"),
  ctaLink: document.querySelector("[data-cta-link]"),
  restartButton: document.querySelector("[data-restart-button]"),
  founderImage: document.querySelector("[data-founder-image]"),
  portraitFallback: document.querySelector("[data-portrait-fallback]")
};

function initializeFounderVisual() {
  if (CONFIG.founderImagePath) {
    ui.founderImage.src = CONFIG.founderImagePath;
    ui.founderImage.hidden = false;
    ui.portraitFallback.hidden = true;
  } else {
    ui.founderImage.hidden = true;
    ui.portraitFallback.hidden = false;
  }
}

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => {
    const isActive = key === name;
    screen.hidden = !isActive;
    screen.classList.toggle("is-active", isActive);
  });
}

function updateProgress() {
  const totalSteps = CONTENT.questions.length;
  const currentStep = Math.max(state.stepIndex + 1, 0);
  const progressPercent = totalSteps ? (currentStep / totalSteps) * 100 : 0;

  ui.progress.hidden = currentStep === 0;
  ui.progressFill.style.width = `${progressPercent}%`;
  ui.progressCount.textContent = `Step ${Math.min(currentStep, totalSteps)} of ${totalSteps}`;
}

function startFlow(entryType) {
  state.entryType = entryType;
  state.goal = "";
  state.format = "";
  state.stage = "";
  state.resultState = null;
  state.stepIndex = 0;

  renderQuestion();
}

function renderQuestion() {
  const question = CONTENT.questions[state.stepIndex];
  const entryContent = CONTENT.entryContent[state.entryType];

  showScreen("question");
  updateProgress();

  ui.questionTitle.textContent = question.title[state.entryType];
  ui.questionHelp.textContent = entryContent.questionHelp;
  ui.backButton.hidden = state.stepIndex === 0;

  ui.answerList.innerHTML = "";

  question.answers.forEach((answer) => {
    const button = document.createElement("button");
    const selectedValue = state[question.key];

    button.type = "button";
    button.className = "ls-answer-button";
    button.textContent = answer.label;
    button.dataset.value = answer.value;

    if (selectedValue === answer.value) {
      button.classList.add("is-selected");
    }

    button.addEventListener("click", () => handleAnswer(question.key, answer.value));
    ui.answerList.appendChild(button);
  });
}

function handleAnswer(key, value) {
  state[key] = value;

  if (state.stepIndex < CONTENT.questions.length - 1) {
    state.stepIndex += 1;
    renderQuestion();
    return;
  }

  buildResultState();
  showLoadingState();
}

function buildResultState() {
  state.resultState = {
    entryType: state.entryType,
    goal: state.goal,
    format: state.format,
    stage: state.stage
  };
}

function showLoadingState() {
  const entryContent = CONTENT.entryContent[state.entryType];

  showScreen("loading");
  updateProgress();
  ui.loadingCopy.textContent = entryContent.loadingCopy;

  window.setTimeout(() => {
    renderResult();
  }, CONFIG.loadingDelayMs);
}

function renderResult() {
  const entryContent = CONTENT.entryContent[state.entryType];
  const recommendation = CONTENT.recommendationBlocks[state.goal];
  const cta = CONTENT.ctaBlocks[state.format];
  const stageNote = CONTENT.contextNotes[state.stage];

  showScreen("result");
  updateProgress();

  ui.resultTitle.textContent = entryContent.resultTitle;
  ui.resultIntro.textContent = entryContent.resultIntro;
  ui.recommendationHeadline.textContent =
    state.entryType === "learner" ? recommendation.learnerHeadline : recommendation.guideHeadline;
  ui.recommendationSupport.textContent = recommendation.support;
  ui.fitCopy.textContent = recommendation.fit;
  ui.contextNote.textContent = stageNote;
  ui.ctaTitle.textContent = cta.title;
  ui.ctaCopy.textContent = cta.copy;
  ui.ctaLink.textContent = cta.button;
  ui.ctaLink.href = CONFIG.destinationUrls[state.format];

  ui.moduleList.innerHTML = "";
  recommendation.modules.forEach((moduleName) => {
    const item = document.createElement("li");
    item.textContent = moduleName;
    ui.moduleList.appendChild(item);
  });

  // Placeholder for later GHL field mapping.
  // Example:
  // document.querySelector('[name="goal"]').value = state.goal;
  // document.querySelector('[name="format"]').value = state.format;
}

function goBack() {
  if (state.stepIndex <= 0) {
    return;
  }

  state.stepIndex -= 1;
  renderQuestion();
}

function restartFlow() {
  state.entryType = "";
  state.goal = "";
  state.format = "";
  state.stage = "";
  state.resultState = null;
  state.stepIndex = -1;

  showScreen("intro");
  updateProgress();
}

document.querySelectorAll("[data-entry]").forEach((button) => {
  button.addEventListener("click", () => {
    startFlow(button.dataset.entry);
  });
});

ui.backButton.addEventListener("click", goBack);
ui.restartButton.addEventListener("click", restartFlow);

initializeFounderVisual();
restartFlow();
