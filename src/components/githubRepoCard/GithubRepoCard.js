import React from "react";
import ProjectLanguages from "../../components/projectLanguages/ProjectLanguages";
import "./GithubRepoCard.css";
import { Fade } from "react-reveal";

export default function GithubRepoCard({ repo, theme }) {
  return (
    <article className="repo-card-div" style={{ backgroundColor: theme.highlight, borderColor: theme.secondaryText }}>
      <Fade bottom duration={800} distance="20px">
        <h3 className="repo-name" style={{ color: theme.text }}>{repo.name}</h3>
        <p className="repo-description" style={{ color: theme.text }}>{repo.description}</p>
        {repo.limitation && <p className="repo-limitation" style={{color: theme.secondaryText}}>{repo.limitation}</p>}
        <ProjectLanguages className="repo-languages" logos={repo.languages || []} />
        <div className="repo-actions">
          {repo.url && <a href={repo.url} target="_blank" rel="noopener noreferrer" style={{color: theme.text}}>Source code</a>}
          {repo.evidenceUrl && <a href={repo.evidenceUrl} target="_blank" rel="noopener noreferrer" style={{color: theme.text}}>Repository documentation</a>}
        </div>
      </Fade>
    </article>
  );
}
