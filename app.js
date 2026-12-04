const page = document.documentElement;
const themeButton = document.querySelector("#theme");
const themeIcon = themeButton.querySelector(".bi");

function applyTheme(theme) {
  page.dataset.bsTheme = theme;
  const dark = theme === "dark";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeIcon.classList.toggle("bi-moon-stars", !dark);
  themeIcon.classList.toggle("bi-sun", dark);
  document.querySelector('meta[name="theme-color"]').content = "#102f28";
}

applyTheme(preferredTheme());
themeButton.addEventListener("click", () => {
  const selection = page.dataset.bsTheme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(cssLabThemeKey, selection);
  } catch {
    // The selected theme applies to the open page.
  }
  applyTheme(selection);
});
themeQuery.addEventListener("change", () => applyTheme(preferredTheme()));

const menu = document.querySelector("#menu");
menu.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (!menu.classList.contains("show")) return;
    const target = document.querySelector(link.hash);
    menu.addEventListener("hidden.bs.offcanvas", () => {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }, { once: true });
    bootstrap.Offcanvas.getInstance(menu).hide();
  });
});

const cssSwitch = document.querySelector("#apply-css");
const heroPreview = document.querySelector("#hero-preview");
cssSwitch.addEventListener("change", () => {
  heroPreview.classList.toggle("no-demo-css", !cssSwitch.checked);
});

const lessonModal = document.querySelector("#lesson-modal");
const lessonButtons = Array.from(document.querySelectorAll("[data-lesson]"));
const lessonTitle = document.querySelector("#lesson-title");
const lessonContent = document.querySelector("#lesson-content");
const lessonNumber = document.querySelector("#lesson-number");
const nextLesson = document.querySelector("#next-lesson");
let activeLesson = 0;

function showLesson(index) {
  activeLesson = index;
  const trigger = lessonButtons[index];
  const card = trigger.closest(".lesson-card");
  lessonTitle.textContent = card.querySelector("h3").textContent;
  lessonNumber.textContent = "Tema " + card.querySelector(".lesson-number").textContent;
  const template = document.querySelector("#lesson-" + trigger.dataset.lesson);
  lessonContent.replaceChildren(template.content.cloneNode(true));
  lessonContent.scrollTop = 0;
  nextLesson.hidden = index === lessonButtons.length - 1;
}
lessonModal.addEventListener("show.bs.modal", (event) => {
  const index = lessonButtons.indexOf(event.relatedTarget);
  if (index >= 0) showLesson(index);
});
lessonModal.addEventListener("shown.bs.modal", () => lessonTitle.focus({ preventScroll: true }));
nextLesson.addEventListener("click", () => {
  showLesson(activeLesson + 1);
  lessonTitle.focus({ preventScroll: true });
});

const layout = document.querySelector(".layout-demo");
const layoutCode = document.querySelector("#layout-code");
const styleExamples = {
  flex: ".contenedor {\n  display: flex;\n  gap: 12px;\n  justify-content: space-between;\n}",
  grid: ".contenedor {\n  display: grid;\n  gap: 12px;\n  grid-template-columns: 1fr 1fr;\n}",
};

document.querySelectorAll('input[name="layout"]').forEach((control) => {
  control.addEventListener("change", () => {
    layout.dataset.layout = control.value;
    layoutCode.textContent = styleExamples[control.value];
  });
});

const viewportInput = document.querySelector("#responsive-width");
const viewportValue = document.querySelector("#responsive-value");
const viewportFit = document.querySelector("#viewport-fit");
const viewportFrame = document.querySelector("#responsive-frame");
const frameHeight = 236;

viewportFrame.srcdoc = `<!doctype html>
<html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Demostración de media queries</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; background: #dcf0e6; color: #123b2e; font: 700 18px system-ui, sans-serif; }
  .caption { margin: 0; padding: 11px 18px; color: white; background: #174637; }
  .tarjetas { display: grid; gap: 12px; grid-template-columns: 1fr; padding: 16px; }
  .tarjetas span { display: grid; place-items: center; min-height: 70px; border-radius: 12px; background: #206854; color: white; }
  .tarjetas span:nth-child(2) { background: #ffd779; color: #35240f; }
  @media (min-width: 576px) {
    .tarjetas { grid-template-columns: 1fr 1fr; }
  }
</style>
<p class="caption">Vista adaptable</p>
<div class="tarjetas"><span>Tarjeta A</span><span>Tarjeta B</span></div>
</html>`;

function resizeViewport() {
  if (!viewportFit.clientWidth) return;
  const width = viewportInput.valueAsNumber;
  const zoom = Math.min(1, viewportFit.clientWidth / width);
  viewportValue.textContent = width + " px";
  viewportFit.style.height = frameHeight * zoom + "px";
  viewportFrame.style.width = width + "px";
  viewportFrame.style.height = frameHeight + "px";
  viewportFrame.style.transform = "translateX(-50%) scale(" + zoom + ")";
}

viewportInput.addEventListener("input", resizeViewport);
document.querySelector("#lab-responsive-tab").addEventListener("shown.bs.tab", resizeViewport);
const viewportObserver = new ResizeObserver(resizeViewport);
viewportObserver.observe(viewportFit.parentElement);

const layerRange = document.querySelector("#layer-range");
const layerPreview = document.querySelector("#layer-preview");
const layerValue = document.querySelector("#layer-value");
const layerText = document.querySelector("#layer-text");
const layerCode = document.querySelector("#layer-code");

layerRange.addEventListener("input", () => {
  const value = layerRange.value;
  layerPreview.style.setProperty("--amber-order", value);
  layerValue.textContent = value;
  layerText.textContent = value;
  layerCode.textContent = ".naranja {\n  position: absolute;\n  z-index: " + value + ";\n}";
});

const questions = [
  {
    prompt: "¿Qué parte de una regla CSS indica a qué elementos se aplicará?",
    options: ["El valor", "El selector", "La propiedad"],
    answer: 1,
    explanation: "El selector identifica los elementos. El bloque entre llaves contiene las declaraciones.",
  },
  {
    prompt: "Si compiten estas reglas normales en la misma capa, ¿qué selector tiene mayor especificidad?",
    options: ["p", ".aviso", "#mensaje"],
    answer: 2,
    explanation: "Un selector de ID pesa más que uno de clase o de tipo.",
  },
  {
    prompt: "¿Cuál es la mejor opción para definir a la vez filas y columnas explícitas?",
    options: ["CSS Grid", "Flexbox", "z-index"],
    answer: 0,
    explanation: "Grid define filas y columnas. Flexbox distribuye principalmente sobre un eje.",
  },
  {
    prompt: "¿Desde qué ancho se activa @media (min-width: 576px)?",
    options: ["Por debajo de 576 px", "Desde 576 px, incluido ese valor", "Solo a 576 px"],
    answer: 1,
    explanation: "min-width incluye el valor indicado y todos los anchos superiores.",
  },
  {
    prompt: "¿Cuál de estos selectores es un pseudoelemento?",
    options: [":hover", ":checked", "::before"],
    answer: 2,
    explanation: "::before genera una caja que se puede estilizar. :hover y :checked son pseudoclases.",
  },
];

const form = document.querySelector("#quiz-form");
const answers = document.querySelector("#quiz-options");
const question = document.querySelector("#question-text");
const stepLabel = document.querySelector("#quiz-step");
const counter = document.querySelector("#quiz-counter");
const progress = document.querySelector("#quiz-progress");
const feedback = document.querySelector("#quiz-feedback");
const submitAnswer = document.querySelector("#check-answer");
const nextQuestion = document.querySelector("#next-question");
const result = document.querySelector("#quiz-result");
const resultHeading = document.querySelector("#result-heading");
let current = 0;
let score = 0;
let answered = false;

function updateQuizProgress(resolved) {
  progress.setAttribute("aria-valuenow", String(resolved));
  progress.firstElementChild.style.width = resolved / questions.length * 100 + "%";
  counter.textContent = resolved + " de " + questions.length + " resueltas";
}

function renderQuestion(moveFocus = false) {
  const item = questions[current];
  stepLabel.textContent = "Pregunta " + (current + 1) + " de " + questions.length;
  question.textContent = item.prompt;
  answers.replaceChildren(...item.options.map((option, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "form-check quiz-option";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.id = "answer-" + index;
    radio.value = index;
    radio.required = true;
    radio.className = "form-check-input";
    const label = document.createElement("label");
    label.className = "form-check-label";
    label.htmlFor = radio.id;
    label.textContent = option;
    wrapper.append(radio, label);
    return wrapper;
  }));
  answered = false;
  feedback.hidden = true;
  submitAnswer.hidden = false;
  nextQuestion.hidden = true;
  result.hidden = true;
  form.hidden = false;
  if (moveFocus) question.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (answered) return;
  const choice = answers.querySelector(":checked");
  if (!choice) return;
  answered = true;
  const item = questions[current];
  const correct = Number(choice.value) === item.answer;
  score += Number(correct);
  feedback.className = "alert quiz-feedback " + (correct ? "alert-success" : "alert-warning");
  feedback.textContent = (correct ? "¡Correcto! " : "Respuesta correcta: " + item.options[item.answer] + ". ") + item.explanation;
  feedback.hidden = false;
  updateQuizProgress(current + 1);
  submitAnswer.hidden = true;
  nextQuestion.textContent = current === questions.length - 1 ? "Ver resultado" : "Siguiente pregunta";
  nextQuestion.hidden = false;
  nextQuestion.focus({ preventScroll: true });
  answers.querySelectorAll("input").forEach((radio) => { radio.disabled = true; });
});

nextQuestion.addEventListener("click", () => {
  current += 1;
  if (current < questions.length) {
    renderQuestion(true);
    return;
  }
  stepLabel.textContent = "Quiz finalizado";
  resultHeading.textContent = score + " de " + questions.length + " respuestas correctas";
  document.querySelector("#result-text").textContent = score === questions.length
    ? "Completaste el repaso. Vuelve al laboratorio y prueba una combinación diferente."
    : "Puedes volver a revisar el temario antes de repetir el quiz.";
  form.hidden = true;
  result.hidden = false;
  resultHeading.focus();
});

document.querySelector("#restart-quiz").addEventListener("click", () => {
  current = 0;
  score = 0;
  updateQuizProgress(0);
  renderQuestion(true);
});

renderQuestion();
