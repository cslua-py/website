import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import PageHead from "../components/PageHead.jsx";
import usePageTitle from "../components/usePageTitle.js";
import { getQuiz } from "../explore/quiz/library.js";
import { rank } from "../explore/quiz/score.js";
import NotFound from "./NotFound.jsx";

// Nothing is saved anywhere (no storage, no requests, nothing in the address): the answers live in
// this component's state and disappear when the page is closed or reloaded.
function Play({ quiz }) {
  usePageTitle(quiz.title);

  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);

  const questionRef = useRef(null);
  const resultRef = useRef(null);
  // Which element should get the focus after the next render (set by the handlers, so nothing
  // steals the focus when the page first loads).
  const focusTarget = useRef(null);
  useEffect(() => {
    const target = { question: questionRef, result: resultRef }[focusTarget.current];
    target?.current?.focus();
    focusTarget.current = null;
  });

  const total = quiz.questions.length;
  const index = answers.length;
  const done = index >= total;
  const question = quiz.questions[index];

  // `choice` is passed in (not read from `picked`) so Enter on an option can pick and go on in one go.
  function next(choice) {
    if (choice === null) return;
    setAnswers((list) => [...list, choice]);
    setPicked(null);
    focusTarget.current = index + 1 >= total ? "result" : "question";
  }

  // Enter picks the focused option and goes on. j and k move like the down and up arrows (picking
  // as they go, as the arrows do on radios), wrapping around at both ends.
  function onOptionKeyDown(event, i) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "Enter") {
      event.preventDefault();
      next(i);
    } else if (event.key === "j" || event.key === "k") {
      event.preventDefault();
      const radios = [...event.currentTarget.closest("fieldset").querySelectorAll("input[type=radio]")];
      const step = event.key === "j" ? 1 : -1;
      const target = radios[(i + step + radios.length) % radios.length];
      target.focus();
      target.click();
    }
  }

  function restart() {
    setAnswers([]);
    setPicked(null);
    focusTarget.current = "question";
  }

  const [winner, ...others] = done ? rank(quiz, answers) : [];

  return (
    <>
      <PageHead title={quiz.title}>{quiz.intro}</PageHead>
      <section className="section">
        <div className="wrap">
          {done ? (
            <div className="panel quiz quiz-result">
              <p className="eyebrow">Tu resultado</p>
              <h2 className="h-panel quiz-question" tabIndex={-1} ref={resultRef}>
                {winner.result.name}
              </h2>
              <p>{winner.result.description}</p>

              <h3 className="h-panel">A favor</h3>
              <ul>
                {winner.result.pros.map((pro) => (
                  <li key={pro}>{pro}</li>
                ))}
              </ul>

              <div className="quiz-con">
                <h3 className="h-panel">En contra</h3>
                <p>{winner.result.con}</p>
              </div>

              <p>
                <a className="inline-link" href={winner.result.url} target="_blank" rel="noopener noreferrer">
                  Sitio oficial de {winner.result.name}
                </a>
              </p>

              <h3 className="h-panel">También cerca de vos</h3>
              <ol className="quiz-near">
                {others.slice(0, 2).map(({ result, affinity }) => (
                  <li key={result.id}>
                    {result.name} <span className="muted">(afinidad {affinity}%)</span>
                  </li>
                ))}
              </ol>
              <p className="muted">
                Es un juego: las respuestas suman puntos y gana quien más suma. No es una recomendación
                técnica, y nada de lo que respondiste se guarda.
              </p>

              <div className="cta">
                <button className="btn" type="button" onClick={restart}>Empezar de nuevo</button>
                <Link className="btn btn-outline" to="/explore/quiz">Ver otros quizzes</Link>
              </div>
            </div>
          ) : (
            <div className="panel quiz">
              <p className="quiz-meta">
                <span>Pregunta {index + 1} de {total}</span>
              </p>
              <h2 className="h-panel quiz-question" id="quiz-question" tabIndex={-1} ref={questionRef}>
                {question.question}
              </h2>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  next(picked);
                }}
              >
                <fieldset aria-labelledby="quiz-question">
                  <ul className="quiz-options">
                    {question.options.map((option, i) => (
                      <li key={option.text}>
                        <label className="quiz-option">
                          <input
                            type="radio"
                            name="option"
                            checked={picked === i}
                            onChange={() => setPicked(i)}
                            onKeyDown={(event) => onOptionKeyDown(event, i)}
                          />
                          <span>{option.text}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </fieldset>
                <p className="muted">Elegí con las flechas (o j y k) y confirmá con Enter.</p>
                <button className="btn" type="submit" disabled={picked === null}>
                  {index + 1 >= total ? "Ver mi resultado" : "Siguiente"}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function QuizPlay() {
  const { quizSlug } = useParams();
  const quiz = getQuiz(quizSlug);
  // `key` starts a fresh play when the visitor goes from one quiz to another.
  return quiz ? <Play key={quiz.slug} quiz={quiz} /> : <NotFound />;
}
