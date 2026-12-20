import Home from "./Home.jsx";
import About from "./About.jsx";
import Team from "./Team.jsx";
import Join from "./Join.jsx";
import Bylaws from "./Bylaws.jsx";
import Contact from "./Contact.jsx";
import Explore from "./Explore.jsx";
import { SECTIONS } from "../explore/sections.js";

// The pages of the site, shared by the app (App.jsx) and the text-mode site (src/lite/), so a
// new page only has to be added here. An empty path is the home page. /team/:slug is handled
// separately by each. An entry with `lite: false` is app-only: the text-mode site leaves it out.
export const PAGES = [
  { path: "", Component: Home },
  { path: "about", Component: About },
  { path: "team", Component: Team },
  { path: "join", Component: Join },
  { path: "bylaws", Component: Bylaws },
  { path: "contact", Component: Contact },
  { path: "explore", Component: Explore, lite: false },
  ...SECTIONS.flatMap(({ slug, Component, routes = [] }) => [
    { path: `explore/${slug}`, Component, lite: false },
    ...routes.map((route) => ({ path: `explore/${route.path}`, Component: route.Component, lite: false })),
  ]),
];
