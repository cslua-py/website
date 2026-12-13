import { createContext, useContext, useEffect } from "react";

const BASE = "CSLUA · Club de Software Libre";

export const formatTitle = (title) => (title ? `${title} · CSLUA` : BASE);

// There is no document while rendering on the server (the /lite prerender), so there the title
// is handed to this callback to become the page's <title>. In the app nothing provides it.
export const TitleCollector = createContext(null);

export default function usePageTitle(title) {
  const collect = useContext(TitleCollector);
  collect?.(formatTitle(title));

  useEffect(() => {
    document.title = formatTitle(title);
  }, [title]);
}
