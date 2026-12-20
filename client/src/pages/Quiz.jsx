import { Link } from "react-router";
import PageHead from "../components/PageHead.jsx";
import usePageTitle from "../components/usePageTitle.js";
import { QUIZZES } from "../explore/quiz/library.js";

export default function Quiz() {
  usePageTitle("Quiz");

  return (
    <>
      <PageHead title="¿Cuál X es para vos?">
        Respondé unas preguntas y descubrí cuál va con vos. Son juegos: no reemplazan probar las
        cosas por tu cuenta.
      </PageHead>
      <section className="section">
        <div className="wrap">
          <ul className="cards cards-4">
            {QUIZZES.map(({ slug, title, intro }) => (
              <li key={slug}>
                <h4>
                  <Link className="card-link" to={`/explore/quiz/${slug}`}>{title}</Link>
                </h4>
                <p>{intro}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
