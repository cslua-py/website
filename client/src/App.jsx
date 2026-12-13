import { Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import Member from "./pages/Member.jsx";
import NotFound from "./pages/NotFound.jsx";
import { PAGES } from "./pages/routes.js";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {PAGES.map(({ path, Component }) =>
          path ? (
            <Route key={path} path={path} element={<Component />} />
          ) : (
            <Route key="home" index element={<Component />} />
          ),
        )}
        <Route path="team/:slug" element={<Member />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
