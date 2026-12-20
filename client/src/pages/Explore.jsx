import { Link } from "react-router";
import PageHead from "../components/PageHead.jsx";
import usePageTitle from "../components/usePageTitle.js";
import { SECTIONS } from "../explore/sections.js";

export default function Explore() {
  usePageTitle("Explorá");

  return (
    <>
      <PageHead title="Explorá">
        Juegos y desafíos para aprender sobre software libre sin que parezca tarea. No guardamos nada
        de lo que hacés acá.
      </PageHead>
      <section className="section">
        <div className="wrap">
          <ul className="cards cards-4">
            {SECTIONS.map(({ slug, title, text }) => (
              <li key={slug}>
                <h4>
                  <Link className="card-link" to={`/explore/${slug}`}>{title}</Link>
                </h4>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
