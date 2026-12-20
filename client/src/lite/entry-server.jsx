// Server entry of the text-mode site (/lite). scripts/prerender.js bundles this file with Vite,
// calls renderLite() for each of ROUTES and saves the HTML. It uses the same pages and data as
// the app, so there is one copy of the content.
import { renderToString } from "react-dom/server";
import { Route, Routes, StaticRouter } from "react-router";
import { formatTitle, TitleCollector } from "../components/usePageTitle.js";
import { memberSlugFromPath } from "../data/memberSchema.js";
import { TEAM } from "../data/team.js";
import NotFound from "../pages/NotFound.jsx";
import { hasCustomProfile } from "../pages/profiles/index.js";
import { PAGES } from "../pages/routes.js";
import LiteLayout from "./LiteLayout.jsx";
import LiteMember from "./LiteMember.jsx";
import LOGO from "./logo-ascii.js";

const BASENAME = "/lite";

// App-only pages (`lite: false` in routes.js) have no text-mode version.
const LITE_PAGES = PAGES.filter((page) => page.lite !== false);

// Every page, and one per member found in src/members/ (nothing is listed by hand).
export const ROUTES = [
  ...LITE_PAGES.map(({ path }) => `/${path}`),
  ...TEAM.map((member) => `/team/${member.slug}`),
];

// Custom profiles are loaded on demand so that one that cannot even be imported without a
// browser does not take the others down with it.
const profileLoaders = import.meta.glob(["../members/*/Profile.jsx", "!../members/_*/**"]);

async function loadProfile(slug) {
  const entry = Object.entries(profileLoaders).find(([path]) => memberSlugFromPath(path) === slug);
  return entry ? (await entry[1]()).default : null;
}

function LiteApp({ url, Profile }) {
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
          <Route path="team/:slug" element={<LiteMember Profile={Profile} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </LiteLayout>
    </StaticRouter>
  );
}

function render(url, Profile) {
  let title = formatTitle();
  const html = renderToString(
    <TitleCollector value={(next) => (title = next)}>
      <LiteApp url={url} Profile={Profile} />
    </TitleCollector>,
  );
  return { html, title };
}

export async function renderLite(url) {
  const slug = url.startsWith("/team/") ? url.slice("/team/".length) : null;
  const custom = slug !== null && hasCustomProfile(slug);

  // A member's own page that cannot be rendered here must not fail the build (and a pull
  // request): the standard profile is shown instead, and the problem is reported.
  let Profile = null;
  if (custom) {
    try {
      Profile = await loadProfile(slug);
    } catch (error) {
      console.warn(`[lite] src/members/${slug}/Profile.jsx could not be loaded without a browser (${error.message}). Using the standard profile.`);
    }
  }

  try {
    return render(url, Profile);
  } catch (error) {
    if (!Profile) throw error;
    console.warn(`[lite] src/members/${slug}/Profile.jsx could not be rendered without a browser (${error.message}). Using the standard profile.`);
    return render(url, null);
  }
}
