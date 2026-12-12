import React from "react";
import "./GithubRepoCard.css";

export default function GithubRepoCard({ repo, theme }) {
  const links = [
    ["Source code", repo.url],
    ["Documentation", repo.evidenceUrl],
    ["Screenshot", repo.screenshotUrl],
    ["Code review", repo.changeUrl],
  ];
  return (
    <article className="repo-card-div" aria-labelledby={repo.id}
      style={{ backgroundColor: theme.highlight, color: theme.text, borderColor: theme.headerColor }}>
      <h3 className="repo-name" id={repo.id} style={{ color: theme.text }}>{repo.name}</h3>
      <p className="repo-description">{repo.description}</p>
      <p className="repo-limitation" style={{ color: theme.secondaryText }}>{repo.limitation}</p>
      <p className="repo-stack">{repo.languages.map(lang => lang.name).join(" · ")}</p>
      <div className="repo-actions">
        {links.map(([label, url]) => (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer"
             aria-label={label + " for " + repo.name + " (new tab)"}
             style={{ color: theme.imageHighlight }}>{label}</a>
        ))}
      </div>
    </article>
  );
}
