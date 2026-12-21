// Server entry of the text-mode site (/lite). scripts/prerender.js bundles this file with Vite,
// calls renderLite() for each of ROUTES and saves the HTML. It uses the same pages and data as
// the app, so there is one copy of the content.
import { renderToString } from "react-dom/server";
import { Route, Routes, StaticRouter } from "react-router";
import { formatTitle, TitleCollector } from "../components/usePageTitle.js";
import NotFound from "../pages/NotFound.jsx";
import { PAGES } from "../pages/routes.js";
import LiteLayout from "./LiteLayout.jsx";
import LiteTeam from "./LiteTeam.jsx";
import LOGO from "./logo-ascii.js";

const BASENAME = "/lite";

// App-only pages (`lite: false` in routes.js) have no text-mode version. The team page is
// replaced by a plain list (LiteTeam): there are no pages for individual members here.
const LITE_PAGES = PAGES.filter((page) => page.lite !== false).map((page) =>
  page.path === "team" ? { ...page, Component: LiteTeam } : page,
);

export const ROUTES = LITE_PAGES.map(({ path }) => `/${path}`);

function LiteApp({ url }) {
  return (
    <StaticRouter location={BASENAME + (url === "/" ? "/" : url)} basename={BASENAME}>
      <LiteLayout>
        <Routes>
          {LITE_PAGES.map(({ path, Component }) =>
            path ? (
              <Route key={path} path={path} element={<Component />} />
            ) : (
              <Route
                key="home"
                index
                element={
                  <>
                    <pre aria-hidden="true">{LOGO}</pre>
                    <Component />
                  </>
                }
              />
            ),
          )}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </LiteLayout>
    </StaticRouter>
  );
}

export function renderLite(url) {
  let title = formatTitle();
  const html = renderToString(
    <TitleCollector value={(next) => (title = next)}>
      <LiteApp url={url} />
    </TitleCollector>,
  );
  return { html, title };
}
