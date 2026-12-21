import usePageTitle from "../components/usePageTitle.js";
import { TEAM } from "../data/team.js";

// The team in the text-mode site: one list of names and roles, no links, no member pages
// (decision 44). Coordinators come first with their role; anyone else, whatever their group
// is now or becomes later, falls under "Miembros" with just a name.
export default function LiteTeam() {
  usePageTitle("Equipo");

  const coordinators = TEAM.filter((member) => member.group === "coordinators");
  const others = TEAM.filter((member) => member.group !== "coordinators");

  return (
    <>
      <h1>Equipo</h1>
      <p>Las personas que forman el club.</p>
      {coordinators.length > 0 && (
        <>
          <h2>Coordinadores</h2>
          <ul>
            {coordinators.map((member) => (
              <li key={member.slug}>{member.role ? `${member.name} — ${member.role}` : member.name}</li>
            ))}
          </ul>
        </>
      )}
      {others.length > 0 && (
        <>
          <h2>Miembros</h2>
          <ul>
            {others.map((member) => (
              <li key={member.slug}>{member.name}</li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
