import type { Education } from "../../content/schema";
import { clubStatus, shortHash } from "@/lib/content-links";
import { OsWindow } from "./os-window";

export function EducationLog({ education }: { education: Education }) {
  const degreeHash = shortHash(
    `${education.degree.institution}-${education.degree.program}`,
  );

  return (
    <div className="edu-log">
      <OsWindow title="education.git">
        <ol className="git-log">
          <li className="git-commit">
            <p className="os-label">
              {degreeHash} · {education.degree.period}
            </p>
            <h3>{education.degree.program}</h3>
            <p>{education.degree.institution}</p>
            <ul>
              {education.degree.modules.map((module, index) => (
                <li key={`${module}-${index}`}>{module}</li>
              ))}
            </ul>
          </li>
          {education.clubs.map((club) => {
            const hash = shortHash(`${club.name}-${club.role}`);
            return (
              <li className="git-commit git-branch" key={`${club.name}-${club.role}`}>
                <p className="os-label">
                  {hash} · branch clubs/{club.name} · {club.period}
                </p>
                <h3>{club.role}</h3>
                <p>{club.name}</p>
                <p>{club.summary}</p>
              </li>
            );
          })}
          <li className="git-commit git-merge">
            <p className="os-label">merge clubs → main</p>
            <p>Campus roles land back on the main education history.</p>
          </li>
        </ol>
      </OsWindow>

      <OsWindow title="ps clubs">
        <div className="ps-table-wrap">
          <table className="ps-table">
            <caption className="sr-only">Club roles</caption>
            <thead>
              <tr>
                <th scope="col">ROLE</th>
                <th scope="col">ORG</th>
                <th scope="col">SINCE</th>
                <th scope="col">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {education.clubs.map((club) => (
                <tr key={`${club.name}-${club.role}-row`}>
                  <td>{club.role}</td>
                  <td>{club.name}</td>
                  <td>{club.period}</td>
                  <td>{clubStatus(club.period)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </OsWindow>
    </div>
  );
}
