import Home from "./Home.jsx";
import About from "./About.jsx";
import Team from "./Team.jsx";
import Join from "./Join.jsx";
import Bylaws from "./Bylaws.jsx";
import Contact from "./Contact.jsx";

// The pages of the site, shared by the app (App.jsx) and the text-mode site (src/lite/), so a
// new page only has to be added here. An empty path is the home page. /team/:slug is handled
// separately by each.
export const PAGES = [
  { path: "", Component: Home },
  { path: "about", Component: About },
  { path: "team", Component: Team },
  { path: "join", Component: Join },
  { path: "bylaws", Component: Bylaws },
  { path: "contact", Component: Contact },
];
