import React from "react";
import GithubRepoCard from "../../components/githubRepoCard/GithubRepoCard";
import { projects } from "../../portfolio";
import "../projects/Project.css";

export default function Projects({ theme }) {
  return (
    <section className="main" id="opensource" aria-labelledby="opensource-title">
      <h2 id="opensource-title">Selected projects</h2>
      <div className="repo-cards-div-main">
        {projects.data.filter(project => project.featured).map(project => (
          <GithubRepoCard key={project.id} repo={project} theme={theme} />
        ))}
      </div>
    </section>
  );
}
