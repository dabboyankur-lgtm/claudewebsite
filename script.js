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
   11. Start the app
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
      explanation: "Keep personal information private. What you type into an AI tool may be stored."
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
// progress looks like: { lessons: { "m1-l1": true }, quizScores: { m1: 4 } }
let progress = loadProgress();

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.lessons && saved.quizScores) {
      return saved;
    }
  } catch (error) {
    // If localStorage is blocked or the data is broken, start fresh.
  }
  return { lessons: {}, quizScores: {} };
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

// Total XP is calculated from saved progress, so it is always accurate.
function calculateXP() {
  let xp = 0;
  modules.forEach(function (module) {
    xp += getLessonsDone(module) * XP_PER_LESSON;
    xp += getBestScore(module.id) * XP_PER_CORRECT_ANSWER;
    if (isModuleComplete(module)) {
      xp += XP_MODULE_BONUS;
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
  return max;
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
    moduleBtn.textContent = complete ? "Review Module" : steps > 0 ? "Continue Module" : "Start Module";

    // Dashboard checklist
    const checkItem = document.querySelector('[data-check="' + module.id + '"]');
    checkItem.classList.toggle("done", complete);
    checkItem.querySelector(".check-icon").textContent = complete ? "✓" : "○";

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

// Runs a change, then shows pop-ups for any XP earned and badges unlocked.
function applyProgressChange(changeFunction, message) {
  const xpBefore = calculateXP();
  const completeBefore = modules.map(isModuleComplete);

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
}


/* ---------- 6. LESSONS ---------- */
function setupLessons() {
  document.querySelectorAll("[data-lesson]").forEach(function (button) {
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
    "/5 or higher to pass. You earn " + XP_PER_CORRECT_ANSWER + " XP for each correct answer on your best attempt.</p>";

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
    progress = { lessons: {}, quizScores: {} };
    saveProgress();
    modules.forEach(function (module) { renderQuiz(module.id); });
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


/* ---------- 11. START THE APP ---------- */
modules.forEach(function (module) { renderQuiz(module.id); });
setupLessons();
setupPromptGenerator();
setupNavigation();
setupReset();
updateUI();
