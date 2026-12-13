import { useParams } from "react-router";
import usePageTitle from "../components/usePageTitle.js";
import { getMember } from "../data/team.js";
import DefaultProfile from "../pages/profiles/DefaultProfile.jsx";
import { hasCustomProfile } from "../pages/profiles/index.js";
import NotFound from "../pages/NotFound.jsx";

// A member's page in the text-mode site. `Profile` is the member's own page when it could be
// rendered without a browser; with no promise about how it looks in a text browser (those pages
// are made to be looked at). If it is null, the standard profile stands in.
export default function LiteMember({ Profile }) {
  const { slug } = useParams();
  const member = getMember(slug);
  usePageTitle(member ? member.name : "Página no encontrada");

  if (!member) return <NotFound />;

  // Plain links: <Link> would add the /lite prefix, and this one leaves it on purpose.
  const original = <a href={`/team/${slug}`}>página original</a>;

  if (Profile) {
    return (
      <>
        <p>
          Esta página personal está pensada para navegadores gráficos y puede no verse bien en modo
          texto. Podés ver la {original}.
        </p>
        <Profile member={member} />
      </>
    );
  }

  return (
    <>
      {hasCustomProfile(slug) && (
        <p>
          Este integrante tiene una página propia, pensada para navegadores gráficos. Podés ver la{" "}
          {original}.
        </p>
      )}
      <DefaultProfile member={member} />
    </>
  );
}
