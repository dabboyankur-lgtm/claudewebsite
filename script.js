/* =========================================================
   AI ACADEMY - JAVASCRIPT
   Sections:
   1. Settings (XP values, modules, badges)
   2. Quiz questions
   3. Saving & loading progress (localStorage)
   4. XP & progress calculations
   5. Updating the page (dashboard, badges, indicators)
   6. Lessons
   7. Quizzes
   8. Prompt generator & copy button
   9. Navigation (mobile menu + active link)
   10. Toast pop-up messages
   11. AI Practice Lab (rule-based prompt coach)
   12. Completion celebration
   13. Start the app
   ========================================================= */


/* ---------- 1. SETTINGS ---------- */
// Change these numbers to adjust how much XP students earn.
const XP_PER_LESSON = 25;
const XP_PER_CORRECT_ANSWER = 10;
const XP_MODULE_BONUS = 50;
const PASSING_SCORE = 3;          // out of 5 questions
const STORAGE_KEY = "aiAcademyProgress";

// Each module has 4 lessons (matching data-lesson="..." in index.html) and a badge.
const modules = [
  {
    id: "m1",
    name: "AI Fundamentals",
    lessons: ["m1-l1", "m1-l2", "m1-l3", "m1-l4"],
    badge: "AI Explorer 🧠"
  },
  {
    id: "m2",
    name: "Practical AI Tools",
    lessons: ["m2-l1", "m2-l2", "m2-l3", "m2-l4"],
    badge: "Prompt Pro 🛠️"
  },
  {
    id: "m3",
    name: "Responsible AI",
    lessons: ["m3-l1", "m3-l2", "m3-l3", "m3-l4"],
    badge: "Ethics Guardian 🛡️"
  }
];

// AI Practice Lab challenges. Each one gives its XP only once.
// "check" receives the prompt's score (0-10) and returns true when the challenge is met.
const labChallenges = [
  { id: "firstPrompt",   text: "Get feedback on your first prompt", xp: 15, check: function (score) { return true; } },
  { id: "goodPrompt",    text: "Write a prompt that scores 7/10 or higher", xp: 15, check: function (score) { return score >= 7; } },
  { id: "perfectPrompt", text: "Write a perfect 10/10 prompt", xp: 20, check: function (score) { return score === 10; } }
];

// Rank names shown on the dashboard as students level up (every 100 XP = 1 level).
const ranks = ["AI Rookie", "AI Learner", "AI Explorer", "AI Builder", "AI Expert", "AI Master", "AI Legend"];


/* ---------- 2. QUIZ QUESTIONS ---------- */
// "answer" is the position of the correct option (0 = first option).
const quizData = {
  m1: [
    {
      question: "What is artificial intelligence (AI)?",
      options: [
        "A robot that thinks and feels exactly like a human",
        "Computer systems that do tasks that usually need human intelligence",
        "Any computer that is connected to the internet",
        "A program that can never make mistakes"
      ],
      answer: 1,
      explanation: "AI systems perform tasks like understanding language or recognizing images, but they don't think or feel like people."
    },
    {
      question: "How does a machine learning model learn?",
      options: [
        "A programmer writes every single rule by hand",
        "It reads the user's mind",
        "It finds patterns in lots of example data",
        "It copies answers from other computers"
      ],
      answer: 2,
      explanation: "Machine learning models are trained on example data and learn patterns they can use to make predictions."
    },
    {
      question: "What makes generative AI different from other AI?",
      options: [
        "It creates new content like text, images, or music",
        "It only sorts emails into folders",
        "It only works without electricity",
        "It can only do math problems"
      ],
      answer: 0,
      explanation: "Generative AI generates new content based on patterns it learned from its training data."
    },
    {
      question: "Which of these is an everyday example of AI?",
      options: [
        "A paper notebook",
        "A wall clock",
        "A music app recommending songs you might like",
        "A light switch"
      ],
      answer: 2,
      explanation: "Recommendation systems use AI to learn what you like and suggest similar music, videos, or products."
    },
    {
      question: "What does it mean when an AI chatbot \"hallucinates\"?",
      options: [
        "It refuses to answer any questions",
        "It gives an answer that sounds confident but is false or made up",
        "It turns its screen off to save power",
        "It answers in a different language"
      ],
      answer: 1,
      explanation: "AI can produce believable but incorrect information, which is why you should always double-check important facts."
    }
  ],

  m2: [
    {
      question: "ChatGPT, Claude, and Gemini are examples of what?",
      options: [
        "Video game consoles",
        "AI chatbots built on large language models",
        "Social media websites",
        "Computer antivirus programs"
      ],
      answer: 1,
      explanation: "All three are AI assistants powered by large language models. You talk to them by typing prompts."
    },
    {
      question: "What is a \"prompt\"?",
      options: [
        "The question or instructions you give to an AI tool",
        "A button that turns the AI off",
        "A type of computer virus",
        "The AI's password"
      ],
      answer: 0,
      explanation: "A prompt is what you type to tell the AI what you want. Better prompts lead to better answers."
    },
    {
      question: "Which is the BEST way to use AI to study for a test?",
      options: [
        "Ask it to take the test for you",
        "Copy its answers onto your homework",
        "Ask it to quiz you on the material you've been learning",
        "Skip studying because AI knows everything"
      ],
      answer: 2,
      explanation: "Using AI to quiz yourself helps you actually learn and remember the material."
    },
    {
      question: "Which prompt will most likely get the most helpful answer?",
      options: [
        "\"History.\"",
        "\"Tell me stuff.\"",
        "\"Help.\"",
        "\"Act as a history tutor. Explain the causes of World War I to a 10th grader in 5 bullet points.\""
      ],
      answer: 3,
      explanation: "Strong prompts include a role, a clear task, context (like grade level), and a format."
    },
    {
      question: "An AI tool gives you a surprising fact for your report. What should you do?",
      options: [
        "Verify it using your textbook or a trusted source",
        "Use it right away because AI is always right",
        "Ask a friend to copy it too",
        "Make the fact sound even more surprising"
      ],
      answer: 0,
      explanation: "AI can be wrong, so always check important facts against reliable sources before using them."
    }
  ],

  m3: [
    {
      question: "What causes AI bias?",
      options: [
        "AI tools being too slow",
        "Training data that is unbalanced or reflects unfair human patterns",
        "Using AI at night",
        "Having too many users at once"
      ],
      answer: 1,
      explanation: "AI learns from data made by people. If the data is unbalanced or unfair, the AI's results can be too."
    },
    {
      question: "Which information should you NEVER share with an AI chatbot?",
      options: [
        "The topic you're studying",
        "Your grade level",
        "Your passwords and home address",
        "The name of a famous scientist"
      ],
      answer: 2,
      explanation: "Keep personal information private. Depending on the service and its settings, what you type may be saved, reviewed, or used for training."
    },
    {
      question: "What is a deepfake?",
      options: [
        "An AI-generated fake image, video, or audio that looks or sounds real",
        "A very deep swimming pool",
        "A type of strong password",
        "A computer that is turned off"
      ],
      answer: 0,
      explanation: "Deepfakes can spread misinformation, so check the source before believing or sharing them."
    },
    {
      question: "Which use of AI follows academic integrity?",
      options: [
        "Turning in an AI-written essay as your own work",
        "Using AI to answer test questions during the test",
        "Hiding that you used AI when your teacher asks",
        "Using AI to brainstorm ideas when your teacher allows it"
      ],
      answer: 3,
      explanation: "Using AI to support your learning, following your teacher's rules, and being honest about it is responsible use."
    },
    {
      question: "You see a shocking news video online that might be AI-generated. What should you do first?",
      options: [
        "Share it right away so others see it",
        "Check if trusted news sources are reporting the same thing",
        "Leave an angry comment",
        "Assume it's real because it looks real"
      ],
      answer: 1,
      explanation: "Checking trusted sources before sharing helps stop the spread of misinformation."
    }
  ]
};


/* ---------- 3. SAVING & LOADING PROGRESS ---------- */
// progress looks like:
// { lessons: { "m1-l1": true }, quizScores: { m1: 4 }, labChallenges: { firstPrompt: true } }
let progress = loadProgress();

function emptyProgress() {
  return { lessons: {}, quizScores: {}, labChallenges: {} };
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved === "object") {
      // "|| {}" keeps older saves (from before the Practice Lab existed) working.
      return {
        lessons: saved.lessons || {},
        quizScores: saved.quizScores || {},
        labChallenges: saved.labChallenges || {}
      };
    }
  } catch (error) {
    // If localStorage is blocked or the data is broken, start fresh.
  }
  return emptyProgress();
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    // Saving can fail in private browsing; the site still works for this visit.
  }
}


/* ---------- 4. XP & PROGRESS CALCULATIONS ---------- */
function getLessonsDone(module) {
  return module.lessons.filter(function (lessonId) {
    return progress.lessons[lessonId] === true;
  }).length;
}

function getBestScore(moduleId) {
  return progress.quizScores[moduleId] || 0;
}

function isQuizPassed(moduleId) {
  return getBestScore(moduleId) >= PASSING_SCORE;
}

// A module is complete when all 4 lessons are done AND the quiz is passed.
function isModuleComplete(module) {
  return getLessonsDone(module) === module.lessons.length && isQuizPassed(module.id);
}

// Steps for one module: 4 lessons + 1 passed quiz = 5 steps.
function getModuleSteps(module) {
  return getLessonsDone(module) + (isQuizPassed(module.id) ? 1 : 0);
}

function countCompletedModules() {
  return modules.filter(isModuleComplete).length;
}

function allModulesComplete() {
  return countCompletedModules() === modules.length;
}

function countLabChallengesDone() {
  return labChallenges.filter(function (challenge) {
    return progress.labChallenges[challenge.id] === true;
  }).length;
}

// Total XP is calculated from saved progress (not added up click by click),
// so the same lesson, quiz answer, or challenge can never be counted twice.
function calculateXP() {
  let xp = 0;
  modules.forEach(function (module) {
    xp += getLessonsDone(module) * XP_PER_LESSON;
    xp += getBestScore(module.id) * XP_PER_CORRECT_ANSWER;
    if (isModuleComplete(module)) {
      xp += XP_MODULE_BONUS;
    }
  });
  labChallenges.forEach(function (challenge) {
    if (progress.labChallenges[challenge.id]) {
      xp += challenge.xp;
    }
  });
  return xp;
}

function calculateMaxXP() {
  let max = 0;
  modules.forEach(function (module) {
    max += module.lessons.length * XP_PER_LESSON;
    max += quizData[module.id].length * XP_PER_CORRECT_ANSWER;
    max += XP_MODULE_BONUS;
  });
  labChallenges.forEach(function (challenge) {
    max += challenge.xp;
  });
  return max;
}

// Finds the first unfinished lesson or quiz so the dashboard can suggest it.
function getNextStep() {
  for (const module of modules) {
    for (const lessonId of module.lessons) {
      if (!progress.lessons[lessonId]) {
        const title = document.querySelector('[data-lesson="' + lessonId + '"]').closest(".lesson").querySelector("h3").textContent;
        return { href: "#lesson-" + lessonId, text: title + " (" + module.name + ")" };
      }
    }
    if (!isQuizPassed(module.id)) {
      return { href: "#quiz-" + module.id, text: "the " + module.name + " quiz" };
    }
  }
  return null;
}


/* ---------- 5. UPDATING THE PAGE ---------- */
// Call this any time progress changes. It refreshes everything on screen.
function updateUI() {
  const xp = calculateXP();
  const level = Math.floor(xp / 100) + 1;

  // XP and level
  document.getElementById("nav-xp").textContent = xp;
  document.getElementById("total-xp").textContent = xp;
  document.getElementById("max-xp").textContent = calculateMaxXP();
  document.getElementById("level").textContent = level;
  document.getElementById("rank").textContent = ranks[Math.min(level - 1, ranks.length - 1)];
  document.getElementById("next-level").textContent = level >= ranks.length
    ? "🏆 Top level reached!"
    : (level * 100 - xp) + " XP to Level " + (level + 1);

  // Quick stat tiles
  const modulesDone = countCompletedModules();
  let lessonsDone = 0;
  modules.forEach(function (module) { lessonsDone += getLessonsDone(module); });
  document.getElementById("modules-done").textContent = modulesDone;
  document.getElementById("badges-done").textContent = modulesDone; // one badge per completed module
  document.getElementById("lessons-done").textContent = lessonsDone;
  document.getElementById("lab-done").textContent = countLabChallengesDone();

  updateWelcome(xp, level);
  updateChallengeList();

  // Overall progress bar
  let stepsDone = 0;
  let totalSteps = 0;
  modules.forEach(function (module) {
    stepsDone += getModuleSteps(module);
    totalSteps += module.lessons.length + 1;
  });
  const percent = Math.round((stepsDone / totalSteps) * 100);
  document.getElementById("progress-fill").style.width = percent + "%";
  document.getElementById("progress-percent").textContent = percent + "%";
  document.getElementById("progress-bar").setAttribute("aria-valuenow", percent);
  document.getElementById("steps-done").textContent = stepsDone;

  // Each module: cards, status chips, checklist, badges
  modules.forEach(function (module) {
    const steps = getModuleSteps(module);
    const totalModuleSteps = module.lessons.length + 1;
    const complete = isModuleComplete(module);

    let statusText = "Not started";
    let statusClass = "";
    if (complete) {
      statusText = "✓ Completed";
      statusClass = "complete";
    } else if (steps > 0) {
      statusText = "In progress";
      statusClass = "in-progress";
    }

    // Status chips (on the homepage card and at the top of the module)
    document.querySelectorAll('[data-status="' + module.id + '"]').forEach(function (chip) {
      chip.textContent = statusText;
      chip.className = "status-chip " + statusClass;
    });

    // Homepage module card
    document.querySelector('[data-mini-bar="' + module.id + '"]').style.width = (steps / totalModuleSteps) * 100 + "%";
    document.querySelector('[data-steps="' + module.id + '"]').textContent = steps;
    document.querySelector('[data-module-card="' + module.id + '"]').classList.toggle("complete", complete);
    const moduleBtn = document.querySelector('[data-module-btn="' + module.id + '"]');
    moduleBtn.textContent = complete ? "Review Module →" : steps > 0 ? "Continue Module →" : "Start Module →";

    // Dashboard checklist + quiz score chip
    const checkItem = document.querySelector('[data-check="' + module.id + '"]');
    checkItem.classList.toggle("done", complete);
    checkItem.querySelector(".check-icon").textContent = complete ? "✓" : "○";
    const quizChip = document.querySelector('[data-quiz-score="' + module.id + '"]');
    const attempted = progress.quizScores[module.id] !== undefined;
    quizChip.textContent = attempted ? "Quiz: " + getBestScore(module.id) + "/5" : "Quiz: –";
    quizChip.className = "quiz-chip" + (attempted ? (isQuizPassed(module.id) ? " passed" : " failed") : "");

    // Badges
    const badge = document.querySelector('[data-badge="' + module.id + '"]');
    badge.classList.toggle("locked", !complete);
    badge.classList.toggle("unlocked", complete);
    badge.querySelector(".badge-status").textContent = complete ? "🏆 Unlocked!" : "🔒 Locked";

    // Lesson buttons
    module.lessons.forEach(function (lessonId) {
      const button = document.querySelector('[data-lesson="' + lessonId + '"]');
      if (progress.lessons[lessonId]) {
        button.textContent = "✓ Completed";
        button.classList.add("completed");
        button.disabled = true;
      } else {
        button.textContent = "Mark Complete +" + XP_PER_LESSON + " XP";
        button.classList.remove("completed");
        button.disabled = false;
      }
    });

    // Best quiz score
    const bestLabel = document.querySelector("#quiz-" + module.id + " .quiz-best");
    if (bestLabel) {
      const best = getBestScore(module.id);
      bestLabel.textContent = progress.quizScores[module.id] === undefined
        ? "Not attempted yet"
        : "Best score: " + best + "/5" + (best >= PASSING_SCORE ? " ✓ Passed" : "");
    }
  });
}

// Updates the welcome message and "next step" button on the dashboard.
function updateWelcome(xp, level) {
  const title = document.getElementById("welcome-title");
  const message = document.getElementById("welcome-message");
  const nextBtn = document.getElementById("next-step-btn");
  const celebrateBtn = document.getElementById("show-celebration-btn");
  const nextStep = getNextStep();

  title.textContent = xp > 0 ? "Welcome back, AI Explorer!" : "Welcome, AI Explorer!";

  if (allModulesComplete()) {
    message.textContent = "You've completed every module and earned " + xp + " XP. You're an official AI ACADEMY graduate! 🎓";
    nextBtn.hidden = true;
    celebrateBtn.hidden = false;
  } else {
    message.textContent = xp > 0
      ? "You're Level " + level + " with " + xp + " XP. Next up: " + nextStep.text + "."
      : "Start with Module 1 to earn your first XP. Next up: " + nextStep.text + ".";
    nextBtn.href = nextStep.href;
    nextBtn.textContent = xp > 0 ? "Continue Learning →" : "Start Learning →";
    nextBtn.hidden = false;
    celebrateBtn.hidden = true;
  }
}

// Runs a change, then shows pop-ups for any XP earned and badges unlocked.
function applyProgressChange(changeFunction, message) {
  const xpBefore = calculateXP();
  const completeBefore = modules.map(isModuleComplete);
  const graduatedBefore = allModulesComplete();

  changeFunction();
  saveProgress();

  const xpGained = calculateXP() - xpBefore;
  if (xpGained > 0) {
    showToast("+" + xpGained + " XP · " + message);
  }

  modules.forEach(function (module, index) {
    if (!completeBefore[index] && isModuleComplete(module)) {
      showToast("🏆 Badge unlocked: " + module.badge + " · +" + XP_MODULE_BONUS + " XP module bonus", true);
      const badge = document.querySelector('[data-badge="' + module.id + '"]');
      badge.classList.add("just-unlocked");
      setTimeout(function () { badge.classList.remove("just-unlocked"); }, 700);
    }
  });

  updateUI();

  // Show the celebration only at the moment the last module is completed.
  if (!graduatedBefore && allModulesComplete()) {
    setTimeout(showCelebration, 900);
  }
}


/* ---------- 6. LESSONS ---------- */
function setupLessons() {
  document.querySelectorAll("[data-lesson]").forEach(function (button) {
    // Give each lesson card an id (like "lesson-m1-l2") so the dashboard can link to it.
    button.closest(".lesson").id = "lesson-" + button.dataset.lesson;

    button.addEventListener("click", function () {
      const lessonId = button.dataset.lesson;
      if (progress.lessons[lessonId]) return;

      applyProgressChange(function () {
        progress.lessons[lessonId] = true;
      }, "Lesson complete!");
    });
  });
}


/* ---------- 7. QUIZZES ---------- */
// Builds the quiz HTML for one module from quizData.
function renderQuiz(moduleId) {
  const quizBox = document.getElementById("quiz-" + moduleId);
  const questions = quizData[moduleId];

  // Tracks the current attempt (resets every time the quiz is rendered).
  const attempt = { answered: 0, score: 0 };

  quizBox.innerHTML =
    '<div class="quiz-header">' +
      "<h3>📝 Module Quiz</h3>" +
      '<span class="quiz-best"></span>' +
    "</div>" +
    '<p class="quiz-intro">Answer all 5 questions. Score ' + PASSING_SCORE +
    "/5 or higher to pass. When you finish, you earn " + XP_PER_CORRECT_ANSWER +
    " XP for each correct answer on your best attempt (retakes only add XP if you beat your best score).</p>";

  questions.forEach(function (q, questionIndex) {
    const questionDiv = document.createElement("div");
    questionDiv.className = "question";

    const questionText = document.createElement("p");
    questionText.className = "question-text";
    questionText.textContent = (questionIndex + 1) + ". " + q.question;
    questionDiv.appendChild(questionText);

    const optionsDiv = document.createElement("div");
    optionsDiv.className = "options";

    const feedback = document.createElement("div");
    feedback.className = "feedback";
    feedback.hidden = true;

    q.options.forEach(function (optionText, optionIndex) {
      const optionBtn = document.createElement("button");
      optionBtn.className = "option";
      optionBtn.textContent = optionText;

      optionBtn.addEventListener("click", function () {
        const isCorrect = optionIndex === q.answer;
        const allOptions = optionsDiv.querySelectorAll(".option");

        // Lock this question and show which answer was right
        allOptions.forEach(function (btn) { btn.disabled = true; });
        allOptions[q.answer].classList.add("correct");
        if (!isCorrect) optionBtn.classList.add("incorrect");

        // Show feedback
        feedback.hidden = false;
        feedback.className = "feedback " + (isCorrect ? "correct" : "incorrect");
        feedback.innerHTML = "";
        const title = document.createElement("strong");
        title.textContent = isCorrect
          ? "✅ Correct!"
          : "❌ Incorrect. The correct answer is: " + q.options[q.answer];
        const detail = document.createElement("span");
        detail.textContent = q.explanation;
        feedback.appendChild(title);
        feedback.appendChild(detail);

        attempt.answered++;
        if (isCorrect) attempt.score++;

        if (attempt.answered === questions.length) {
          finishQuiz(moduleId, attempt.score, quizBox);
        }
      });

      optionsDiv.appendChild(optionBtn);
    });

    questionDiv.appendChild(optionsDiv);
    questionDiv.appendChild(feedback);
    quizBox.appendChild(questionDiv);
  });
}

function finishQuiz(moduleId, score, quizBox) {
  const total = quizData[moduleId].length;
  const passed = score >= PASSING_SCORE;

  // Only the best score counts, so retaking a quiz can raise XP but never lower it.
  applyProgressChange(function () {
    if (progress.quizScores[moduleId] === undefined || score > progress.quizScores[moduleId]) {
      progress.quizScores[moduleId] = score;
    }
  }, "Quiz finished!");

  const result = document.createElement("div");
  result.className = "quiz-result" + (passed ? " passed" : "");
  result.innerHTML =
    "<h4>" + (passed ? "🎉 You passed!" : "Keep practicing!") + "</h4>" +
    "<p>You scored <strong>" + score + "/" + total + "</strong>. " +
    (passed
      ? "Great work! Retake the quiz any time to try for a perfect score."
      : "You need " + PASSING_SCORE + "/" + total + " to pass. Review the lessons above and try again.") +
    "</p>";

  const retryBtn = document.createElement("button");
  retryBtn.className = "btn btn-primary btn-small";
  retryBtn.textContent = "Retake Quiz";
  retryBtn.addEventListener("click", function () {
    renderQuiz(moduleId);
    updateUI();
    quizBox.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  result.appendChild(retryBtn);
  quizBox.appendChild(result);
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}


/* ---------- 8. PROMPT GENERATOR & COPY BUTTON ---------- */
// Templates for each task. {topic}, {subject}, and {grade} are replaced with the student's choices.
const promptTasks = {
  explain: "Explain {topic} in {subject} so that a {grade}th grade student can understand it. Start with the big idea, then break it into smaller parts.",
  studyGuide: "Create a one-page study guide on {topic} for my {grade}th grade {subject} class. Include key terms, main ideas, and a short summary at the end.",
  quiz: "Quiz me on {topic} for my {grade}th grade {subject} class. Ask me 5 questions one at a time, wait for my answer, then tell me if I'm right and explain why.",
  flashcards: "Make 10 flashcards about {topic} for my {grade}th grade {subject} class. Put a term or question on the front and a short, clear answer on the back.",
  feedback: "I'm going to paste a piece of writing about {topic} for my {grade}th grade {subject} class. Give me feedback on clarity, organization, and use of evidence. Do not rewrite it for me. Point out what I can improve and why.",
  steps: "I'm working on a {subject} problem about {topic} ({grade}th grade level). Guide me through it step by step using hints and questions. Do not give me the final answer so I can solve it myself."
};

const promptStyles = {
  simple: "Use simple language and short sentences.",
  examples: "Include real-world examples that a teenager can relate to.",
  detailed: "Be detailed and define any important vocabulary words.",
  bullets: "Format your answer as short bullet points."
};

function setupPromptGenerator() {
  const form = document.getElementById("prompt-form");
  const output = document.getElementById("prompt-output");
  const copyBtn = document.getElementById("copy-btn");
  const error = document.getElementById("prompt-error");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    const task = document.getElementById("prompt-task").value;
    const subject = document.getElementById("prompt-subject").value;
    const topic = document.getElementById("prompt-topic").value.trim();
    const grade = document.getElementById("prompt-grade").value;
    const style = document.getElementById("prompt-style").value;

    if (topic === "") {
      error.textContent = "Please type a topic first (for example: cell division).";
      document.getElementById("prompt-topic").focus();
      return;
    }
    error.textContent = "";

    const role = "Act as a friendly and patient " + subject + " tutor. ";
    const taskText = promptTasks[task]
      .replace("{topic}", topic)
      .replace("{subject}", subject)
      .replace("{grade}", grade);
    const ending = " If you are unsure about a fact, tell me so I can check it.";

    output.textContent = role + taskText + " " + promptStyles[style] + ending;
    output.classList.remove("empty");
    copyBtn.disabled = false;
    copyBtn.textContent = "📋 Copy Prompt";
  });

  copyBtn.addEventListener("click", function () {
    copyText(output.textContent).then(function () {
      copyBtn.textContent = "✓ Copied!";
      showToast("Prompt copied! Paste it into your favorite AI tool.");
      setTimeout(function () { copyBtn.textContent = "📋 Copy Prompt"; }, 2000);
    }).catch(function () {
      copyBtn.textContent = "Copy failed: select the text manually";
    });
  });
}

// Copies text to the clipboard. Uses a backup method for older browsers.
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise(function (resolve, reject) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    const worked = document.execCommand("copy");
    document.body.removeChild(temp);
    if (worked) {
      resolve();
    } else {
      reject();
    }
  });
}


/* ---------- 9. NAVIGATION ---------- */
function setupNavigation() {
  const toggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  // Open/close the mobile menu
  toggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen);
  });

  // Close the mobile menu after a link is clicked
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // Highlight the nav link for the section currently on screen
  const links = document.querySelectorAll(".nav-link");
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        links.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  document.querySelectorAll("main section").forEach(function (section) {
    observer.observe(section);
  });
}

// Reset button on the dashboard
function setupReset() {
  document.getElementById("reset-btn").addEventListener("click", function () {
    if (!confirm("Reset all your XP, badges, and progress? This cannot be undone.")) return;
    progress = emptyProgress();
    saveProgress();
    modules.forEach(function (module) { renderQuiz(module.id); });
    clearChat();
    hideCelebration();
    updateUI();
    showToast("Progress reset. Time for a fresh start!");
  });
}


/* ---------- 10. TOAST POP-UP MESSAGES ---------- */
function showToast(message, isBadge) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast" + (isBadge ? " badge-toast" : "");
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(function () {
    toast.classList.add("hide");
    setTimeout(function () { toast.remove(); }, 300);
  }, isBadge ? 4500 : 2800);
}


/* ---------- 11. AI PRACTICE LAB (RULE-BASED PROMPT COACH) ---------- */
// IMPORTANT: Prompt Coach is a SIMULATOR. It does not use a real AI model, an API, or the internet.
// It checks the student's prompt with simple word patterns, gives a score, and builds feedback.
//
// Scoring (10 points total):
//   Clarity  0-3  (is it a full, clear request without vague words?)
//   Task     0-3  (action word + specific topic)
//   Context  0-2  (role, audience/grade level, or purpose)
//   Format   0-2  (format like "bullet points" + a length/amount/reading level)

// Action words that show a clear task.
const ACTION_WORDS = /\b(explain|tell|summari[sz]e|create|make|write|list|compare|contrast|quiz|describe|define|outline|analy[sz]e|translate|brainstorm|review|solve|teach|plan|generate|give|show|identify|suggest|rewrite|edit|proofread|evaluate|break down|walk me through|guide me|help me (understand|study|practice|learn|review|prepare))\b/;
// Who the answer is for (audience or level).
const AUDIENCE_WORDS = /\b(\d{1,2}(st|nd|rd|th)?[- ]?grade(r|rs)?|grade \d{1,2}|freshman|sophomore|junior|senior|high school|middle school|college|beginner|student|students|teen|teenager|kid|class)\b/;
// Giving the AI a role.
const ROLE_WORDS = /\b(act as|you are an?|pretend|role of|tutor|teacher|coach|expert)\b/;
// Explaining the purpose.
const PURPOSE_WORDS = /\b(for my|because|so that|so i can|i am studying|i'm studying|studying for|prepare|preparing|upcoming|test|exam|project|assignment|homework|presentation|i need to|i want to)\b/;
// Asking for a specific format.
const FORMAT_WORDS = /\b(bullet points?|bullets?|list|table|chart|steps|step[- ]by[- ]step|paragraphs?|sentences?|summary|outline|flashcards?|questions|multiple[- ]choice|examples?|analogy|diagram|timeline|study guide|one (question )?at a time|words)\b/;
// Asking for a length, amount, or reading level.
const DETAIL_WORDS = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|short|brief|under|simple language|simple terms|simple words|easy to understand|plain language|in detail|detailed)\b/;
// Vague filler words.
const VAGUE_WORDS = /\b(stuff|things|something|anything|whatever|etc|idk)\b/;
// Special cases.
const GREETING_WORDS = /^(hi|hello|hey|yo|sup|hola|good (morning|afternoon|evening))\b/;
const PRIVATE_INFO = /([^\s@]+@[^\s@]+\.[a-z]{2,})|(\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b)|\b(password|passcode|home address|my address|social security|ssn)\b/;
const CHEATING_WORDS = /\b(write my (essay|paper|report|assignment)|do my (homework|assignment|essay|worksheet)|answer key|answers (to|for) (my|the|this) (test|quiz|homework|worksheet|exam)|write (an|the|my) essay for me)\b/;

// Words that don't count as a "specific topic".
const GENERIC_WORDS = ["science", "math", "history", "english", "biology", "chemistry", "physics", "homework", "topic",
  "subject", "school", "help", "stuff", "things", "thing", "something", "anything", "everything", "info", "information"];
const STOP_WORDS = ["the", "and", "for", "with", "about", "from", "into", "using", "use", "this", "that", "these", "those",
  "please", "can", "could", "would", "should", "will", "you", "your", "what", "how", "why", "when", "who", "which", "are",
  "was", "were", "been", "have", "has", "had", "does", "did", "not", "but", "its", "it's", "also", "more", "most", "some",
  "any", "each", "than", "then", "very", "just", "like", "need", "want", "know", "get", "act", "language", "simple", "grade",
  "points", "point", "time", "question", "multiple", "choice", "study", "guide", "level", "way", "easy", "understand", "able", "all", "out"];

// Returns the specific topic words in a prompt (for example "photosynthesis").
function getTopicWords(text) {
  const words = text.replace(/[^a-z\s'-]/g, " ").split(/[\s-]+/);
  const topic = [];
  words.forEach(function (word) {
    word = word.replace(/'/g, "");
    const skip = word.length < 3 || STOP_WORDS.includes(word) || GENERIC_WORDS.includes(word) ||
      ACTION_WORDS.test(word) || AUDIENCE_WORDS.test(word) || ROLE_WORDS.test(word) || PURPOSE_WORDS.test(word) ||
      FORMAT_WORDS.test(word) || DETAIL_WORDS.test(word) || VAGUE_WORDS.test(word);
    if (!skip && !topic.includes(word)) topic.push(word);
  });
  return topic;
}

// Checks a prompt and returns its scores and what was found.
function analyzePrompt(prompt) {
  // Remove emails and phone numbers so they aren't mistaken for topic or format words.
  const text = prompt.toLowerCase()
    .replace(/[^\s@]+@[^\s@]+\.[a-z]{2,}/g, " ")
    .replace(/\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/g, " ");
  const wordCount = prompt.trim().split(/\s+/).length;
  // Remove grade levels first so "10th grade" doesn't count as an amount like "10 bullet points".
  const textWithoutGrades = text.replace(/\b\d{1,2}(st|nd|rd|th)?[- ]?grade(r|rs)?\b/g, " ").replace(/\bgrade \d{1,2}\b/g, " ");

  const actionMatch = text.match(ACTION_WORDS);
  const formatMatch = text.match(FORMAT_WORDS);
  const result = {
    wordCount: wordCount,
    actionWord: actionMatch ? actionMatch[0] : null,
    formatWord: formatMatch ? formatMatch[0] : null,
    topicWords: getTopicWords(text),
    hasAudience: AUDIENCE_WORDS.test(text),
    hasRole: ROLE_WORDS.test(text),
    hasPurpose: PURPOSE_WORDS.test(text),
    hasDetail: DETAIL_WORDS.test(textWithoutGrades),
    isVague: VAGUE_WORDS.test(text),
    hasPrivateInfo: PRIVATE_INFO.test(prompt.toLowerCase()),
    asksToCheat: CHEATING_WORDS.test(prompt.toLowerCase())
  };

  // Clarity (0-3): longer, complete requests are clearer; vague words and rambling lower it.
  let clarity = wordCount <= 4 ? 1 : wordCount <= 7 ? 2 : 3;
  if (result.isVague) clarity--;
  if (wordCount > 120) clarity--;
  result.clarity = Math.max(0, clarity);

  // Task (0-3): an action word, a specific topic, and extra detail about it.
  let task = 0;
  if (result.actionWord) task++;
  if (result.topicWords.length >= 1) task++;
  if (result.topicWords.length >= 2 || (result.topicWords.length >= 1 && result.formatWord)) task++;
  result.task = task;

  // Context (0-2): one point each for role, audience, or purpose (max 2).
  const contextCount = (result.hasRole ? 1 : 0) + (result.hasAudience ? 1 : 0) + (result.hasPurpose ? 1 : 0);
  result.context = Math.min(2, contextCount);

  // Format (0-2): a format, plus a length/amount/reading level.
  result.format = (result.formatWord ? 1 : 0) + (result.hasDetail ? 1 : 0);

  result.score = result.clarity + result.task + result.context + result.format;
  // A prompt that asks AI to do your schoolwork for you is not a "good" study prompt, so cap its score.
  if (result.asksToCheat) result.score = Math.min(result.score, 4);
  return result;
}

// Builds a stronger version of the student's prompt by adding the missing parts.
function buildImprovedPrompt(prompt, result) {
  if (!result.actionWord || result.topicWords.length === 0) {
    return "Act as a biology tutor. Explain photosynthesis to a 9th-grade student in 5 bullet points, using simple language.";
  }
  let improved = prompt.trim().replace(/[.!?]+$/, "");
  if (!result.hasRole) {
    improved = "Act as a helpful tutor. " + improved.charAt(0).toUpperCase() + improved.slice(1);
  }
  if (!result.hasAudience) improved += " for a 10th-grade student";
  if (!result.formatWord) improved += " in 5 bullet points";
  else if (!result.hasDetail) improved += ", using simple language";
  return improved + ".";
}

// Small helper to create an element with a class and text.
function makeEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function addListSection(parent, heading, items) {
  parent.appendChild(makeEl("h5", "", heading));
  const list = makeEl("ul");
  items.forEach(function (item) { list.appendChild(makeEl("li", "", item)); });
  parent.appendChild(list);
}

// Creates the coach's feedback message for a scored prompt.
function buildFeedbackMessage(prompt, result) {
  const score = result.score;
  let tier, label, intro;
  if (result.asksToCheat) {
    tier = "tier-low"; label = "Rethink this prompt";
    intro = "This prompt asks AI to do your schoolwork for you, so it can't score well here. Strong study prompts ask AI to help you learn.";
  } else if (score <= 3) {
    tier = "tier-low"; label = "Needs work";
    intro = "This prompt is too vague for an AI to give a really useful answer. It needs a specific topic, a clear task, and some context.";
  } else if (score <= 6) {
    tier = "tier-mid"; label = "Getting there";
    intro = "Good start! The AI will understand the basic request, but adding context and a format will get you a much better answer.";
  } else if (score <= 9) {
    tier = "tier-high"; label = "Strong prompt";
    intro = "Strong prompt! It includes a clear task and helpful details. A small tweak could make it perfect.";
  } else {
    tier = "tier-top"; label = "Excellent prompt";
    intro = "Excellent! It's clear, specific, gives context, and asks for a format. This is how skilled AI users write prompts.";
  }

  const msg = makeEl("div", "msg msg-bot");

  // Score circle + summary
  const scoreRow = makeEl("div", "score-row");
  const circle = makeEl("div", "score-circle " + tier);
  circle.appendChild(makeEl("strong", "", String(score)));
  circle.appendChild(makeEl("small", "", "/10"));
  const summary = makeEl("div");
  summary.appendChild(makeEl("p", "score-label", label));
  summary.appendChild(makeEl("p", "score-intro", intro));
  scoreRow.appendChild(circle);
  scoreRow.appendChild(summary);
  msg.appendChild(scoreRow);

  // Score breakdown bars
  const breakdown = makeEl("div", "breakdown");
  [["Clarity", result.clarity, 3], ["Task", result.task, 3], ["Context", result.context, 2], ["Format", result.format, 2]]
    .forEach(function (row) {
      const line = makeEl("div", "breakdown-row");
      line.appendChild(makeEl("span", "", row[0]));
      const bar = makeEl("div", "breakdown-bar");
      const fill = makeEl("div", "breakdown-fill");
      fill.style.width = (row[1] / row[2]) * 100 + "%";
      bar.appendChild(fill);
      line.appendChild(bar);
      line.appendChild(makeEl("span", "breakdown-value", row[1] + "/" + row[2]));
      breakdown.appendChild(line);
    });
  msg.appendChild(breakdown);

  // What went well
  const strengths = [];
  if (result.clarity === 3) strengths.push("Your prompt is clear and written as a complete request.");
  if (result.actionWord) strengths.push('You used a clear action word ("' + result.actionWord + '"), so the AI knows what to do.');
  if (result.topicWords.length > 0) {
    strengths.push("You named a specific topic (" + result.topicWords.slice(0, 3).map(function (w) { return '"' + w + '"'; }).join(", ") + ").");
  }
  if (result.hasRole) strengths.push("You gave the AI a role, which shapes the style and expertise of the answer.");
  if (result.hasAudience) strengths.push("You gave context about who the answer is for, so the AI can match your level.");
  if (result.hasPurpose) strengths.push("You explained your goal, which helps the AI focus on what matters to you.");
  if (result.formatWord) strengths.push('You asked for a specific output format ("' + result.formatWord + '").');
  if (result.hasDetail) strengths.push("You set a length, amount, or reading level.");
  if (strengths.length === 0) strengths.push("You're asking for help, which is a great first step!");
  addListSection(msg, "✅ What you did well", strengths);

  // How to improve (top 3 tips)
  const tips = [];
  if (result.wordCount <= 4) tips.push("Your prompt is very short. Write a full sentence that says exactly what you need.");
  if (!result.actionWord) tips.push('Start with a clear action word such as "Explain," "Summarize," "Compare," or "Quiz me on."');
  if (result.topicWords.length === 0) tips.push('Name a specific topic. Instead of "science," try "photosynthesis" or "Newton\'s laws of motion."');
  else if (result.task < 3) tips.push("Add more detail about which part of the topic you need help with.");
  if (result.isVague) tips.push('Replace vague words like "stuff" or "things" with exact terms.');
  if (result.context < 2) {
    if (!result.hasAudience) tips.push('Add context about your level, like "for a 10th-grade student."');
    if (!result.hasRole) tips.push('Give the AI a role, like "Act as a biology tutor."');
    if (!result.hasPurpose) tips.push('Say why you need it, like "I\'m studying for a test on Friday."');
  }
  if (!result.formatWord) tips.push('Ask for a format, like "in 5 bullet points," "as a table," or "as 3 practice questions."');
  if (!result.hasDetail) tips.push('Set a length or reading level, like "in under 100 words" or "using simple language."');
  if (result.wordCount > 120) tips.push("Your prompt is very long. Trim it so the main request stands out.");
  if (tips.length === 0) tips.push("Nothing to fix! Next, practice follow-up prompts like \"Can you give me a real-world example?\"");
  addListSection(msg, "💡 How to improve", tips.slice(0, 3));

  // Safety checks (connect to Module 3)
  const hasPrivateInfo = result.hasPrivateInfo;
  const asksToCheat = result.asksToCheat;

  // Stronger version the student can try (only if it really scores higher,
  // and never for prompts with private info or that ask AI to do the work).
  if (score < 10 && !hasPrivateInfo && !asksToCheat) {
    const improved = buildImprovedPrompt(prompt, result);
    if (analyzePrompt(improved).score > score) {
      const upgrade = makeEl("div", "upgrade");
      upgrade.appendChild(makeEl("p", "upgrade-label", result.actionWord && result.topicWords.length ? "Try this stronger version:" : "Example of a stronger prompt:"));
      upgrade.appendChild(makeEl("p", "upgrade-text", improved));
      const useBtn = makeEl("button", "btn btn-ghost btn-small", "Use this prompt");
      useBtn.addEventListener("click", function () {
        const input = document.getElementById("chat-input");
        input.value = improved;
        input.focus();
      });
      upgrade.appendChild(useBtn);
      msg.appendChild(upgrade);
    }
  }

  // Safety reminders
  if (hasPrivateInfo) {
    msg.appendChild(makeEl("p", "msg-warning", "🔒 Privacy check: it looks like your prompt includes personal information (like an email, phone number, or password). Never share private details with an AI tool."));
  }
  if (asksToCheat) {
    msg.appendChild(makeEl("p", "msg-warning", "📚 Academic integrity check: asking AI to do your work for you usually breaks school rules. Try asking it to help you learn instead, like \"Give me feedback on my essay outline.\""));
  }

  return msg;
}

function addChatMessage(element) {
  const messages = document.getElementById("chat-messages");
  messages.appendChild(element);
  // Scroll so the top of the newest message is visible.
  messages.scrollTop = element.offsetTop - 12;
}

function addWelcomeMessage() {
  addChatMessage(makeEl("div", "msg msg-bot",
    "Hi! I'm Prompt Coach, a prompt practice simulator (not a real AI). Type a prompt you might send to ChatGPT, Claude, or Gemini, and I'll score it out of 10 and show you how to make it better. Not sure where to start? Tap an example below."));
}

function clearChat() {
  document.getElementById("chat-messages").innerHTML = "";
  document.getElementById("chat-input").value = "";
  addWelcomeMessage();
}

let coachIsTyping = false;

function sendPrompt() {
  const input = document.getElementById("chat-input");
  const prompt = input.value.trim();
  if (prompt === "" || coachIsTyping) return;

  addChatMessage(makeEl("div", "msg msg-user", prompt));
  input.value = "";

  // Show a short "typing" animation so the coach feels like a chat partner.
  coachIsTyping = true;
  document.getElementById("send-btn").disabled = true;
  const typing = makeEl("div", "msg msg-bot typing");
  typing.innerHTML = "<span></span><span></span><span></span>";
  typing.setAttribute("aria-label", "Prompt Coach is typing");
  addChatMessage(typing);

  setTimeout(function () {
    typing.remove();
    coachIsTyping = false;
    document.getElementById("send-btn").disabled = false;

    const lower = prompt.toLowerCase();
    const wordCount = prompt.split(/\s+/).length;

    // Special case: greetings
    if (GREETING_WORDS.test(lower) && wordCount <= 4) {
      addChatMessage(makeEl("div", "msg msg-bot",
        "Hello! 👋 I'm here to help you practice writing prompts. Type a request you'd give an AI tool, like \"Explain how vaccines work for a 9th-grade student in 5 bullet points.\""));
      return;
    }
    // Special case: no real words
    if (!/[a-z]{2,}/.test(lower)) {
      addChatMessage(makeEl("div", "msg msg-bot",
        "I couldn't find any words to check. Try typing a full prompt, like \"Summarize the water cycle in 3 sentences.\""));
      return;
    }

    const result = analyzePrompt(prompt);
    addChatMessage(buildFeedbackMessage(prompt, result));

    // Award Practice Lab challenges (each one only once).
    applyProgressChange(function () {
      labChallenges.forEach(function (challenge) {
        if (challenge.check(result.score)) progress.labChallenges[challenge.id] = true;
      });
    }, "Practice Lab challenge complete!");
  }, 700);
}

// Draws the challenge checklist from the labChallenges list.
function updateChallengeList() {
  const list = document.getElementById("challenge-list");
  list.innerHTML = "";
  labChallenges.forEach(function (challenge) {
    const done = progress.labChallenges[challenge.id] === true;
    const item = makeEl("li", done ? "done" : "");
    item.appendChild(makeEl("span", "check-icon", done ? "✓" : "○"));
    item.appendChild(makeEl("span", "challenge-text", challenge.text));
    item.appendChild(makeEl("span", "xp-tag", "+" + challenge.xp + " XP"));
    list.appendChild(item);
  });
}

function setupPracticeLab() {
  const input = document.getElementById("chat-input");

  document.getElementById("chat-form").addEventListener("submit", function (event) {
    event.preventDefault();
    sendPrompt();
  });

  // Enter sends the message. Shift + Enter makes a new line.
  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendPrompt();
    }
  });

  document.getElementById("clear-chat-btn").addEventListener("click", clearChat);

  document.querySelectorAll(".example-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      input.value = chip.dataset.example;
      sendPrompt();
    });
  });

  addWelcomeMessage();
}


/* ---------- 12. COMPLETION CELEBRATION ---------- */
function showCelebration() {
  if (!allModulesComplete()) return; // only for graduates
  document.getElementById("celebration-xp").textContent = calculateXP();
  document.getElementById("celebration").hidden = false;
  document.body.classList.add("no-scroll");
  document.getElementById("revisit-btn").focus();
}

function hideCelebration() {
  document.getElementById("celebration").hidden = true;
  document.body.classList.remove("no-scroll");
}

function setupCelebration() {
  const overlay = document.getElementById("celebration");
  document.getElementById("celebration-close").addEventListener("click", hideCelebration);
  document.getElementById("revisit-btn").addEventListener("click", hideCelebration);
  document.getElementById("show-celebration-btn").addEventListener("click", showCelebration);

  // Click outside the box or press Escape to close.
  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) hideCelebration();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !overlay.hidden) hideCelebration();
  });
}


/* ---------- 13. START THE APP ---------- */
modules.forEach(function (module) { renderQuiz(module.id); });
setupLessons();
setupPromptGenerator();
setupPracticeLab();
setupCelebration();
setupNavigation();
setupReset();
updateUI();
