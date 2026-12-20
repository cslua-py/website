import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import PageHead from "../components/PageHead.jsx";
import usePageTitle from "../components/usePageTitle.js";
import { buildRound } from "../explore/trivia/round.js";

// Every file in src/explore/trivia/questions/ is a category; nothing is registered by hand.
// scripts/check-trivia.js validates them before the build.
const FILES = import.meta.glob(["../explore/trivia/questions/*.js", "!../explore/trivia/questions/_*.js"], {
  eager: true,
});
const POOL = Object.values(FILES).flatMap(({ default: { category, questions } }) =>
  questions.map((question) => ({ ...question, category })),
);

function verdict(score, total) {
  if (score === total) return "¡Puntaje perfecto! Sabés más de software libre que la mayoría.";
  if (score >= total * 0.7) return "¡Muy bien! Se nota que andás por el software libre.";
  if (score >= total * 0.4) return "No está mal. Con otra ronda seguro mejorás.";
  return "Hay mucho por descubrir, y esa es la parte divertida. Probá otra ronda.";
}

// Nothing is saved anywhere (no storage, no requests): the round lives in this component's state
// and disappears when the page is closed or reloaded.
export default function Trivia() {
  usePageTitle("Trivia");

  const [round, setRound] = useState(() => buildRound(POOL));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const questionRef = useRef(null);
  const nextRef = useRef(null);
  const resultRef = useRef(null);
  // Which element should get the focus after the next render (set by the handlers, so nothing
  // steals the focus when the page first loads).
  const focusTarget = useRef(null);
  useEffect(() => {
    const target = { question: questionRef, next: nextRef, result: resultRef }[focusTarget.current];
    target?.current?.focus();
    focusTarget.current = null;
  });

  const total = round.length;
  const done = index >= total;
  const question = round[index];

  // `choice` is passed in (not read from `picked`) so Enter on an option can pick and check in one go.
  function check(choice) {
    if (choice === null || checked) return;
    setPicked(choice);
    setChecked(true);
    if (choice === question.answer) setScore((s) => s + 1);
    focusTarget.current = "next";
  }

  // Enter picks the focused option and checks it. j and k move like the down and up arrows (picking
  // as they go, as the arrows do on radios), wrapping around at both ends.
  function onOptionKeyDown(event, i) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "Enter") {
      event.preventDefault();
      check(i);
    } else if (event.key === "j" || event.key === "k") {
      event.preventDefault();
      const radios = [...event.currentTarget.closest("fieldset").querySelectorAll("input[type=radio]")];
      const step = event.key === "j" ? 1 : -1;
      const target = radios[(i + step + radios.length) % radios.length];
      target.focus();
      target.click();
    }
  }

  function next() {
    setIndex((i) => i + 1);
    setPicked(null);
    setChecked(false);
    focusTarget.current = index + 1 >= total ? "result" : "question";
  }

  function restart() {
    setRound(buildRound(POOL));
    setIndex(0);
    setPicked(null);
    setChecked(false);
    setScore(0);
    focusTarget.current = "question";
  }

  return (
    <>
      <PageHead title="Trivia de software libre">
        Diez preguntas al azar sobre historia, distros, personas e ideas del software libre. Nada se
        guarda: si recargás la página, empezás de cero.
      </PageHead>
      <section className="section">
        <div className="wrap">
          {total === 0 ? (
            <p className="muted">Todavía no hay preguntas cargadas.</p>
          ) : done ? (
            <div className="panel quiz">
              <h2 className="h-panel quiz-question" tabIndex={-1} ref={resultRef}>
                Tu puntaje: {score} de {total}
              </h2>
              <p>{verdict(score, total)}</p>
              <div className="cta">
                <button className="btn" type="button" onClick={restart}>Jugar de nuevo</button>
                <Link className="btn btn-outline" to="/explore">Volver a Explorá</Link>
              </div>
            </div>
          ) : (
            <div className="panel quiz">
              <p className="quiz-meta">
                <span>Pregunta {index + 1} de {total}</span>
                <span className="quiz-tag">{question.category}</span>
              </p>
              <h2 className="h-panel quiz-question" id="quiz-question" tabIndex={-1} ref={questionRef}>
                {question.question}
              </h2>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  check(picked);
                }}
              >
                <fieldset aria-labelledby="quiz-question" disabled={checked}>
                  <ul className="quiz-options">
                    {question.options.map((option, i) => {
                      const state = checked ? (i === question.answer ? "is-correct" : i === picked ? "is-wrong" : "") : "";
                      return (
                        <li key={option}>
                          <label className={`quiz-option ${state}`}>
                            <input
                              type="radio"
                              name="option"
                              checked={picked === i}
                              onChange={() => setPicked(i)}
                              onKeyDown={(event) => onOptionKeyDown(event, i)}
                            />
                            <span>
                              {option}
                              {state === "is-correct" && <strong className="quiz-mark"> · Correcta</strong>}
                              {state === "is-wrong" && <strong className="quiz-mark"> · Tu respuesta</strong>}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </fieldset>
                {!checked && <p className="muted">Elegí con las flechas (o j y k) y confirmá con Enter.</p>}
                {!checked && (
                  <button className="btn" type="submit" disabled={picked === null}>Responder</button>
                )}
              </form>
              <div className="quiz-feedback" role="status">
                {checked && (
                  <>
                    <p className="quiz-verdict">
                      {picked === question.answer
                        ? "¡Correcto!"
                        : `No era esa: la respuesta correcta es «${question.options[question.answer]}».`}
                    </p>
                    <p>
                      {question.explanation}{" "}
                      <a className="inline-link" href={question.source} target="_blank" rel="noopener noreferrer">
                        Fuente
                      </a>
                    </p>
                  </>
                )}
              </div>
              {checked && (
                <button className="btn" type="button" ref={nextRef} onClick={next}>
                  {index + 1 >= total ? "Ver mi puntaje" : "Siguiente"}
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
