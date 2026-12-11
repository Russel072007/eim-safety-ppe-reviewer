// ==========================================
// EIM PRO - ULTIMATE REVIEWER
// ==========================================

const lessons = [
  {
    id: 1, icon: "⚡", title: "Introduction to EIM",
    category: "FUNDAMENTALS", time: "5 min", color: "#ffad4e",
    description: "Understand Electrical Installation and Maintenance.",
    intro: "Electrical Installation and Maintenance (EIM) involves installing, maintaining, inspecting, and troubleshooting electrical systems and equipment.",
    topics: [
      ["What is EIM?", "EIM focuses on electrical wiring, installation, maintenance, testing, and basic troubleshooting of electrical systems."],
      ["Why is EIM important?", "Proper electrical work helps provide reliable electrical service and reduces the risk of electrical shock, fire, and equipment damage."],
      ["Where is EIM used?", "Residential buildings, commercial buildings, industrial facilities, and other places with electrical systems."]
    ],
    reminder: "Always follow the applicable electrical code, workplace procedures, and instructor supervision."
  },
  {
    id: 2, icon: "🦺", title: "Electrical Safety",
    category: "SAFETY", time: "8 min", color: "#4cdb9a",
    description: "Learn how to recognize and prevent electrical hazards.",
    intro: "Electrical safety means identifying hazards and using proper procedures to prevent electric shock, burns, fires, and other injuries.",
    topics: [
      ["Common electrical hazards", "Damaged insulation, exposed conductors, overloaded circuits, wet conditions, defective equipment, and improper grounding."],
      ["De-energizing equipment", "Before work, equipment must be properly isolated from its energy source. Prevent accidental re-energization and verify absence of voltage using an appropriately rated tester and approved procedure."],
      ["Safe working habits", "Keep work areas dry and orderly, inspect equipment, use proper tools, and never assume a circuit is safe just because a switch is off."],
      ["Emergency response", "Do not touch a person who may still be in contact with electricity. Call emergency services, keep others away, and have the electrical source isolated by a safe, qualified person."]
    ],
    reminder: "Never work on energized electrical equipment unless the task is specifically authorized and performed under the required safety controls by qualified personnel."
  },
  {
    id: 3, icon: "🥽", title: "Personal Protective Equipment",
    category: "PPE", time: "6 min", color: "#58aaff",
    description: "Know the protective equipment used in electrical work.",
    intro: "Personal Protective Equipment (PPE) helps protect workers from hazards when selected correctly, inspected, and used properly.",
    topics: [
      ["Safety helmet", "Helps protect the head from impact and other hazards. Electrical-rated head protection may be required for certain tasks."],
      ["Safety glasses", "Protect the eyes from flying particles and other eye hazards."],
      ["Insulating gloves", "Electrical insulating gloves must be appropriate for the voltage and task, inspected, and tested according to applicable requirements."],
      ["Safety footwear", "Protects the feet against impact and other workplace hazards. Use footwear with the electrical properties required by the task."],
      ["Protective clothing", "Clothing must be appropriate for the hazard, including possible arc-flash exposure where applicable."]
    ],
    reminder: "PPE does not replace safe isolation, risk assessment, and proper work procedures."
  },
  {
    id: 4, icon: "🛠️", title: "Electrical Tools",
    category: "TOOLS", time: "7 min", color: "#bb9aff",
    description: "Identify common electrical tools and their uses.",
    intro: "Electrical workers use specialized tools to install, inspect, test, and maintain electrical systems.",
    topics: [
      ["Screwdrivers", "Used to tighten and loosen screws. Insulated tools may be required for specific electrical tasks."],
      ["Combination pliers", "Used for gripping, bending, and cutting wire, depending on the tool design."],
      ["Wire stripper", "Removes insulation from conductors without unnecessarily damaging the conductor."],
      ["Multimeter", "Measures electrical quantities such as voltage, current, and resistance when used with the correct settings and ratings."],
      ["Clamp meter", "Measures current by clamping around a conductor, following the meter's instructions and safety rating."]
    ],
    reminder: "Inspect tools and test instruments before use. Use equipment rated for the electrical environment."
  },
  {
    id: 5, icon: "🔌", title: "Basic Electrical Concepts",
    category: "FUNDAMENTALS", time: "8 min", color: "#ffbd65",
    description: "Understand voltage, current, resistance, and power.",
    intro: "Electrical concepts help explain how electricity behaves in a circuit.",
    topics: [
      ["Voltage (V)", "Electrical potential difference between two points. It is measured in volts."],
      ["Current (I)", "The rate of flow of electric charge. It is measured in amperes."],
      ["Resistance (R)", "Opposition to current flow. It is measured in ohms."],
      ["Power (P)", "The rate at which electrical energy is transferred. It is measured in watts."],
      ["Ohm's Law", "V = I × R. This relationship connects voltage, current, and resistance in an ohmic circuit."]
    ],
    reminder: "Learn the units: volts (V), amperes (A), ohms (Ω), and watts (W)."
  },
  {
    id: 6, icon: "🧰", title: "Electrical Materials",
    category: "MATERIALS", time: "6 min", color: "#4cdb9a",
    description: "Explore common materials used in electrical installation.",
    intro: "Electrical materials are components used to build and protect electrical wiring systems.",
    topics: [
      ["Electrical wires and cables", "Conductors carry electrical current. Insulation helps prevent unintended contact."],
      ["Conduits", "Provide a protective pathway for conductors."],
      ["Junction boxes", "Enclose and protect approved conductor connections and splices."],
      ["Circuit breakers", "Protect circuits from overcurrent conditions when correctly selected and installed."],
      ["Switches and outlets", "Allow control of electrical loads and provide connection points for equipment."]
    ],
    reminder: "Use materials suitable for the installation, environment, and applicable electrical code."
  },
  {
    id: 7, icon: "🏠", title: "Wiring and Circuits",
    category: "INSTALLATION", time: "9 min", color: "#58aaff",
    description: "Learn the basic ideas behind electrical circuits.",
    intro: "An electrical circuit provides a path for current to flow when a suitable source and complete path are present.",
    topics: [
      ["Series circuit", "Components are connected along one path. The same current flows through each component in an ideal series circuit."],
      ["Parallel circuit", "Components are connected across the same two nodes, providing multiple paths for current."],
      ["Open circuit", "A break in the intended path prevents normal current flow."],
      ["Short circuit", "An unintended low-impedance path can cause excessive current and dangerous heating."],
      ["Grounding and bonding", "Protective measures help reduce shock risk and provide a path for fault current under designed conditions."]
    ],
    reminder: "Actual wiring design and installation must follow approved diagrams and current local electrical rules."
  },
  {
    id: 8, icon: "📏", title: "Testing and Maintenance",
    category: "MAINTENANCE", time: "7 min", color: "#bb9aff",
    description: "Discover why inspection and testing are important.",
    intro: "Electrical maintenance helps keep electrical equipment in safe and reliable working condition.",
    topics: [
      ["Visual inspection", "Look for damage, overheating signs, loose enclosures, corrosion, and other visible defects."],
      ["Continuity testing", "Checks whether an intended conductive path is continuous. Perform only under safe, isolated conditions."],
      ["Voltage testing", "Uses a suitably rated tester and approved method to check for voltage."],
      ["Preventive maintenance", "Planned inspection and servicing can identify problems before equipment fails."],
      ["Documentation", "Record inspections, defects, repairs, and test results according to workplace procedures."]
    ],
    reminder: "Testing and maintenance must be performed by authorized people using safe procedures."
  }
];

const flashcards = [
  ["What does EIM stand for?", "Electrical Installation and Maintenance", "EIM BASICS"],
  ["What does PPE stand for?", "Personal Protective Equipment", "SAFETY"],
  ["What unit is used to measure voltage?", "Volt (V)", "ELECTRICAL CONCEPTS"],
  ["What unit is used to measure current?", "Ampere (A)", "ELECTRICAL CONCEPTS"],
  ["What unit is used to measure resistance?", "Ohm (Ω)", "ELECTRICAL CONCEPTS"],
  ["What is the formula for Ohm's Law?", "V = I × R", "FORMULAS"],
  ["What is the unit of electrical power?", "Watt (W)", "ELECTRICAL CONCEPTS"],
  ["What tool measures voltage, current, and resistance?", "A multimeter, when correctly configured and rated.", "TOOLS"],
  ["What tool removes insulation from a wire?", "Wire stripper", "TOOLS"],
  ["What does a circuit breaker help protect against?", "Overcurrent conditions, such as overloads and short circuits.", "SAFETY"],
  ["What is a series circuit?", "A circuit with components connected along one path.", "CIRCUITS"],
  ["What is a parallel circuit?", "A circuit with multiple paths connected across the same two nodes.", "CIRCUITS"],
  ["What does a conduit do?", "Provides a protective pathway for electrical conductors.", "MATERIALS"],
  ["What is the purpose of a junction box?", "To enclose and protect approved conductor connections.", "MATERIALS"],
  ["What does voltage represent?", "Electrical potential difference between two points.", "ELECTRICAL CONCEPTS"],
  ["What does current represent?", "The rate of flow of electric charge.", "ELECTRICAL CONCEPTS"],
  ["What is the purpose of grounding?", "It is part of a protective system designed to help manage electrical faults.", "SAFETY"],
  ["Should damaged electrical tools be used?", "No. Stop using them, isolate them from service, and report the damage.", "SAFETY"],
  ["What should happen before electrical maintenance?", "Follow the approved isolation procedure, prevent re-energization, and verify a safe condition.", "SAFETY"],
  ["Why is PPE important?", "It helps protect workers from hazards when correctly selected and used.", "PPE"]
];

const quizQuestions = [
  {
    q: "What does EIM stand for?",
    a: ["Electrical Installation and Maintenance", "Electronic Internet Management", "Energy Inspection Method", "Electrical Internal Machine"],
    correct: 0,
    explain: "EIM means Electrical Installation and Maintenance."
  },
  {
    q: "Which unit measures electrical current?",
    a: ["Volt", "Ohm", "Ampere", "Watt"],
    correct: 2,
    explain: "Electrical current is measured in amperes (A)."
  },
  {
    q: "What does PPE mean?",
    a: ["Personal Power Equipment", "Personal Protective Equipment", "Power Protection Element", "Public Protection Equipment"],
    correct: 1,
    explain: "PPE stands for Personal Protective Equipment."
  },
  {
    q: "Which tool is commonly used to remove wire insulation?",
    a: ["Hammer", "Wire stripper", "Hacksaw", "Measuring tape"],
    correct: 1,
    explain: "A wire stripper is designed to remove insulation from a conductor."
  },
  {
    q: "What is the formula for Ohm's Law?",
    a: ["P = V × I", "V = I × R", "R = P × I", "I = V × P"],
    correct: 1,
    explain: "Ohm's Law is V = I × R."
  },
  {
    q: "What should you do if you see an exposed electrical conductor?",
    a: ["Touch it carefully", "Cover it with paper", "Keep away and report it", "Ignore it"],
    correct: 2,
    explain: "Keep people away and report the hazard. Do not touch exposed conductors."
  },
  {
    q: "Which device helps protect a circuit against overcurrent?",
    a: ["Light bulb", "Circuit breaker", "Extension cord", "Switch plate"],
    correct: 1,
    explain: "A correctly selected circuit breaker provides overcurrent protection."
  },
  {
    q: "What is the unit of electrical resistance?",
    a: ["Ampere", "Watt", "Volt", "Ohm"],
    correct: 3,
    explain: "Resistance is measured in ohms (Ω)."
  },
  {
    q: "What is the main purpose of a conduit?",
    a: ["To decorate a wall", "To protect and route conductors", "To measure current", "To produce electricity"],
    correct: 1,
    explain: "Conduits provide a protective pathway for electrical conductors."
  },
  {
    q: "What is a parallel circuit?",
    a: ["A circuit with multiple paths", "A circuit with no source", "A single unbroken wire only", "A circuit with no current"],
    correct: 0,
    explain: "A parallel circuit has multiple paths between the same two nodes."
  },
  {
    q: "What should you do before working on electrical equipment?",
    a: ["Assume the switch is enough", "Follow approved isolation and verification procedures", "Wear ordinary gloves only", "Work as quickly as possible"],
    correct: 1,
    explain: "Proper isolation, prevention of re-energization, and verification are essential."
  },
  {
    q: "What is electrical power measured in?",
    a: ["Ohms", "Amperes", "Watts", "Volts"],
    correct: 2,
    explain: "Electrical power is measured in watts (W)."
  }
];

const scenarios = [
  {
    title: "You notice a damaged electrical cord.",
    description: "A power cord has exposed conductors. Someone is about to use the equipment. What should you do?",
    options: [
      "Use it quickly before anyone notices.",
      "Keep people away, stop its use safely, and report the damage.",
      "Wrap it with ordinary paper.",
      "Touch the exposed part to check if it is live."
    ],
    correct: 1,
    explain: "Damaged cords can cause electric shock and fire. Keep others away, prevent use, and report it for proper isolation and repair by an authorized person."
  },
  {
    title: "A coworker receives an electric shock.",
    description: "You see someone who may still be in contact with an electrical source. What is the safest first response?",
    options: [
      "Grab the person immediately.",
      "Pour water on the equipment.",
      "Do not touch them; call emergency services and have the source isolated safely.",
      "Walk away without warning anyone."
    ],
    correct: 2,
    explain: "Touching the person may expose you to the same electrical danger. Keep clear, call for emergency help, and ensure the power source is isolated safely."
  },
  {
    title: "You are about to inspect electrical equipment.",
    description: "The equipment has been switched off at its normal control. Is it automatically safe to work on?",
    options: [
      "Yes, every switch guarantees isolation.",
      "No. Follow the approved isolation procedure and verify the absence of voltage.",
      "Yes, if the room is bright.",
      "Yes, if you wear a helmet."
    ],
    correct: 1,
    explain: "A normal control switch is not necessarily an isolation device. Follow the required isolation, lockout/tagout where applicable, and voltage verification procedure."
  },
  {
    title: "Your gloves are visibly damaged.",
    description: "You are preparing for a task that requires electrical insulating gloves. You notice a tear. What should you do?",
    options: [
      "Use them for a short task.",
      "Cover the tear with tape.",
      "Do not use them; report and replace them according to requirements.",
      "Wear two pairs of ordinary gloves."
    ],
    correct: 2,
    explain: "Damaged protective equipment must not be relied upon. Use suitable, inspected equipment that meets the task requirements."
  },
  {
    title: "You find water near electrical equipment.",
    description: "There is water on the floor near an electrical panel. What should you do?",
    options: [
      "Walk through the water carefully.",
      "Keep away, warn others, and report the hazard for safe assessment.",
      "Touch the panel to see if it is working.",
      "Use a metal tool to move the water."
    ],
    correct: 1,
    explain: "Water can increase electrical shock risk. Keep people away and have the situation assessed and made safe by authorized personnel."
  }
];

// ==========================================
// SAVED PROGRESS
// ==========================================

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem("eimProProgress")) || {};
  } catch {
    return {};
  }
}

let saved = loadProgress();

function saveProgress() {
  localStorage.setItem("eimProProgress", JSON.stringify(saved));
}

function updateDashboard() {
  const completed = saved.completed || [];
  const percent = Math.round((completed.length / lessons.length) * 100);

  document.getElementById("progressPercent").textContent = percent + "%";
  document.getElementById("progressFill").style.width = percent + "%";
  document.getElementById("cardStat").textContent = saved.cardsReviewed || 0;
  document.getElementById("attemptStat").textContent = saved.attempts || 0;
  document.getElementById("bestStat").textContent = (saved.bestScore || 0) + "%";
  document.getElementById("progressMessage").textContent =
    completed.length === lessons.length
      ? "Amazing! You completed every study module."
      : `${completed.length} of ${lessons.length} modules completed. Keep going!`;
}

// ==========================================
// NAVIGATION
// ==========================================

const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");

function showPage(id) {
  pages.forEach(page => page.classList.toggle("active", page.id === id));

  navLinks.forEach(link =>
    link.classList.toggle("active", link.dataset.section === id)
  );

  const pageLabels = {
    dashboard: "DASHBOARD",
    lessons: "STUDY MODULES",
    lessonDetail: "LESSON",
    flashcards: "FLASHCARDS",
    quiz: "PRACTICE EXAM",
    challenge: "SAFETY CHALLENGE",
    reference: "QUICK REFERENCE"
  };

  document.getElementById("pageName").textContent = pageLabels[id] || "EIM PRO";
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navLinks.forEach(link => {
  link.addEventListener("click", () => showPage(link.dataset.section));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("sidebar").classList.add("open");
});

document.getElementById("closeSidebar").addEventListener("click", () => {
  document.getElementById("sidebar").classList.remove("open");
});

// ==========================================
// LESSON CARDS
// ==========================================

function createLessonCard(lesson) {
  const completed = (saved.completed || []).includes(lesson.id);

  return `
    <article class="lesson-card" data-lesson="${lesson.id}" style="--accent:${lesson.color}">
      <div class="lesson-emoji">${lesson.icon}</div>
      <h3>${lesson.title}</h3>
      <p>${lesson.description}</p>
      <div class="lesson-meta">
        <span>${lesson.time} • ${lesson.category}</span>
        <b>${completed ? "✓ COMPLETED" : "START →"}</b>
      </div>
    </article>
  `;
}

function renderLessons() {
  document.getElementById("dashboardLessons").innerHTML =
    lessons.slice(0, 4).map(createLessonCard).join("");

  document.getElementById("allLessons").innerHTML =
    lessons.map(createLessonCard).join("");

  document.getElementById("moduleStat").textContent = lessons.length;
}

document.addEventListener("click", event => {
  const card = event.target.closest("[data-lesson]");
  if (card) openLesson(Number(card.dataset.lesson));
});

function openLesson(id) {
  const lesson = lessons.find(item => item.id === id);
  if (!lesson) return;

  const topics = lesson.topics.map((topic, index) => `
    <h3>${index + 1}. ${topic[0]}</h3>
    <p>${topic[1]}</p>
  `).join("");

  document.getElementById("lessonContent").innerHTML = `
    <div class="lesson-detail-card">
      <span class="eyebrow">${lesson.category} • ${lesson.time.toUpperCase()}</span>
      <h1>${lesson.icon} ${lesson.title}</h1>
      <p>${lesson.intro}</p>
      ${topics}
      <div class="lesson-callout">
        <b>⚡ REMEMBER THIS</b>
        <p>${lesson.reminder}</p>
      </div>
      <button class="primary-btn" id="completeLesson" style="margin-top:25px">
        ${(saved.completed || []).includes(id) ? "✓ Completed" : "Mark as completed"}
      </button>
    </div>
  `;

  showPage("lessonDetail");

  document.getElementById("completeLesson").addEventListener("click", () => {
    saved.completed = saved.completed || [];

    if (!saved.completed.includes(id)) {
      saved.completed.push(id);
      saveProgress();
      updateDashboard();
      renderLessons();
      showToast("🎉 Lesson completed! Great work!");
      openLesson(id);
    } else {
      showToast("This lesson is already completed.");
    }
  });
}

// ==========================================
// FLASHCARDS
// ==========================================

let currentCard = 0;
let cardFlipped = false;

const flashcardElement = document.getElementById("flashcard");

function renderFlashcard() {
  const card = flashcards[currentCard];

  document.getElementById("flashQuestion").textContent = card[0];
  document.getElementById("flashAnswer").textContent = card[1];
  document.getElementById("flashCategory").textContent = card[2];
  document.getElementById("flashCounter").textContent =
    `CARD ${currentCard + 1} / ${flashcards.length}`;

  document.getElementById("flashProgress").style.width =
    ((currentCard + 1) / flashcards.length * 100) + "%";

  flashcardElement.classList.remove("flipped");
  cardFlipped = false;
}

flashcardElement.addEventListener("click", () => {
  cardFlipped = !cardFlipped;
  flashcardElement.classList.toggle("flipped", cardFlipped);

  if (cardFlipped) {
    saved.cardsReviewed = (saved.cardsReviewed || 0) + 1;
    saveProgress();
    updateDashboard();
  }
});

document.getElementById("nextCard").addEventListener("click", () => {
  currentCard = (currentCard + 1) % flashcards.length;
  renderFlashcard();
});

document.getElementById("prevCard").addEventListener("click", () => {
  currentCard = (currentCard - 1 + flashcards.length) % flashcards.length;
  renderFlashcard();
});

// ==========================================
// PRACTICE QUIZ
// ==========================================

let quizSet = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

const quizBody = document.getElementById("quizBody");

function startQuiz() {
  quizSet = [...quizQuestions]
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);

  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;

  document.getElementById("quizTitle").textContent = "Answer carefully!";
  document.getElementById("quizCount").textContent = "10 QUESTIONS";
  renderQuestion();
}

document.getElementById("startQuiz").addEventListener("click", startQuiz);

function renderQuestion() {
  const question = quizSet[quizIndex];
  quizAnswered = false;

  document.getElementById("quizProgress").style.width =
    (quizIndex / quizSet.length * 100) + "%";

  quizBody.innerHTML = `
    <div class="question-number">QUESTION ${quizIndex + 1} OF ${quizSet.length}</div>
    <h2 class="question-text">${question.q}</h2>
    <div class="answer-list">
      ${question.a.map((answer, index) => `
        <button class="answer-option" data-answer="${index}">
          <b>${String.fromCharCode(65 + index)}.</b> ${answer}
        </button>
      `).join("")}
    </div>
    <div id="answerFeedback"></div>
    <div class="quiz-actions">
      <button class="primary-btn hidden" id="nextQuestion">
        ${quizIndex === quizSet.length - 1 ? "See Results →" : "Next Question →"}
      </button>
    </div>
  `;

  quizBody.querySelectorAll("[data-answer]").forEach(button => {
    button.addEventListener("click", () => selectAnswer(Number(button.dataset.answer)));
  });
}

function selectAnswer(selected) {
  if (quizAnswered) return;
  quizAnswered = true;

  const question = quizSet[quizIndex];
  const correct = selected === question.correct;

  if (correct) quizScore++;

  quizBody.querySelectorAll("[data-answer]").forEach(button => {
    const value = Number(button.dataset.answer);
    button.disabled = true;

    if (value === question.correct) button.classList.add("correct");
    if (value === selected && !correct) button.classList.add("wrong");
  });

  const feedback = document.getElementById("answerFeedback");
  feedback.className = "answer-feedback" + (correct ? "" : " wrong-feedback");
  feedback.innerHTML = `<b>${correct ? "✓ Correct!" : "✕ Not quite!"}</b><br>${question.explain}`;

  document.getElementById("nextQuestion").classList.remove("hidden");
  document.getElementById("quizProgress").style.width =
    ((quizIndex + 1) / quizSet.length * 100) + "%";
}

quizBody.addEventListener("click", event => {
  if (event.target.id !== "nextQuestion") return;

  if (quizIndex < quizSet.length - 1) {
    quizIndex++;
    renderQuestion();
  } else {
    showQuizResults();
  }
});

function showQuizResults() {
  const percent = Math.round((quizScore / quizSet.length) * 100);

  saved.attempts = (saved.attempts || 0) + 1;
  saved.bestScore = Math.max(saved.bestScore || 0, percent);
  saveProgress();
  updateDashboard();

  let message = "Keep practicing. Every attempt helps you improve.";
  if (percent >= 90) message = "Excellent! You have a strong understanding of these topics.";
  else if (percent >= 70) message = "Good job! Review the questions you missed.";
  else if (percent >= 50) message = "You're making progress. Study the modules and try again.";

  document.getElementById("quizTitle").textContent = "Exam completed!";
  document.getElementById("quizProgress").style.width = "100%";

  quizBody.innerHTML = `
    <div class="result-screen">
      <div class="quiz-big-icon">${percent >= 70 ? "🏆" : "📚"}</div>
      <span class="eyebrow">YOUR EXAM RESULT</span>
      <div class="result-score">${percent}%</div>
      <h2>${quizScore} out of ${quizSet.length} correct</h2>
      <p>${message}</p>
      <button class="primary-btn" id="retryQuiz">Try Another Exam ↻</button>
    </div>
  `;

  document.getElementById("retryQuiz").addEventListener("click", startQuiz);
}

// ==========================================
// SAFETY CHALLENGE
// ==========================================

let scenarioIndex = 0;
let scenarioAnswered = false;

function renderScenario() {
  const scenario = scenarios[scenarioIndex];
  scenarioAnswered = false;

  document.getElementById("scenarioNumber").textContent =
    String(scenarioIndex + 1).padStart(2, "0");

  document.getElementById("scenarioTitle").textContent = scenario.title;
  document.getElementById("scenarioDescription").textContent = scenario.description;

  document.getElementById("scenarioFeedback").classList.add("hidden");
  document.getElementById("nextScenario").classList.add("hidden");

  document.getElementById("scenarioOptions").innerHTML =
    scenario.options.map((option, index) => `
      <button class="scenario-option" data-scenario-answer="${index}">
        ${String.fromCharCode(65 + index)}. ${option}
      </button>
    `).join("");
}

document.getElementById("scenarioOptions").addEventListener("click", event => {
  const button = event.target.closest("[data-scenario-answer]");
  if (!button || scenarioAnswered) return;

  scenarioAnswered = true;

  const selected = Number(button.dataset.scenarioAnswer);
  const scenario = scenarios[scenarioIndex];
  const correct = selected === scenario.correct;

  document.querySelectorAll("[data-scenario-answer]").forEach(option => {
    option.disabled = true;
    if (Number(option.dataset.scenarioAnswer) === scenario.correct) {
      option.classList.add("chosen-good");
    }
    if (Number(option.dataset.scenarioAnswer) === selected && !correct) {
      option.classList.add("chosen-bad");
    }
  });

  const feedback = document.getElementById("scenarioFeedback");
  feedback.classList.remove("hidden");
  feedback.innerHTML = `<b>${correct ? "✓ Safe decision!" : "✕ Think about the hazard."}</b><br>${scenario.explain}`;

  document.getElementById("nextScenario").classList.remove("hidden");
});

document.getElementById("nextScenario").addEventListener("click", () => {
  scenarioIndex = (scenarioIndex + 1) % scenarios.length;
  renderScenario();
});

// ==========================================
// TOAST MESSAGE
// ==========================================

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// ==========================================
// INITIALIZE APP
// ==========================================

renderLessons();
renderFlashcard();
renderScenario();
updateDashboard();