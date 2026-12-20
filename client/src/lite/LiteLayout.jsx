import { Fragment } from "react";
import { Link } from "react-router";
import { LICENSE, NAV, SOURCE_URL } from "../config.js";

// The whole frame of the text-mode site: a name, the menu, the page and a short footer. No
// scripts, no styles, no images. Links go through <Link> so they stay under /lite.
export default function LiteLayout({ children }) {
  const menu = NAV.filter((item) => item.lite !== false);

  return (
    <>
      <header>
        <p>
          <Link to="/">CSLUA</Link> · Club de Software Libre
        </p>
        <nav aria-label="Principal">
          {menu.map((item, i) => (
            <Fragment key={item.to}>
              {i > 0 && " · "}
              <Link to={item.to}>{item.label}</Link>
            </Fragment>
          ))}
        </nav>
        <hr />
      </header>
      <main id="content">{children}</main>
      <footer>
        <hr />
        <p>
          © {new Date().getFullYear()} Club de Software Libre de la Universidad Americana (CSLUA).
          Organización estudiantil sin fines de lucro.
        </p>
        <p>
          Software libre bajo <a href={LICENSE.url}>{LICENSE.name}</a>
          {SOURCE_URL && (
            <>
              {" · "}
              <a href={SOURCE_URL}>Código fuente</a>
            </>
          )}
          {" · "}
          {/* A plain link: <Link> would add the /lite prefix. */}
          <a href="/">Versión completa</a>
        </p>
      </footer>
    </>
  );
}
