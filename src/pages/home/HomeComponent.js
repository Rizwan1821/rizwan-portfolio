import React, { Component } from "react";
import Header from "../../components/header/Header";
import Greeting from "../../containers/greeting/Greeting";
import { Link } from "react-router-dom";
import { projects } from "../../portfolio";
import GithubRepoCard from "../../components/githubRepoCard/GithubRepoCard";
import "../projects/Projects.css";
import Skills from "../../containers/skills/Skills";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";

class Home extends Component {
  render() {
    return (
      <div>
        <Header theme={this.props.theme} />
        <Greeting theme={this.props.theme} />
        <section aria-labelledby="featured-heading" style={{maxWidth: 1200, margin: "48px auto", padding: "0 20px"}}>
          <h2 id="featured-heading">Selected security engineering projects</h2>
          <p>RIZ-ONE / R1 · Independent learning portfolio</p>
          <div className="repo-cards-div-main featured-grid">
            {projects.data.filter(project => project.featured).map(project => <GithubRepoCard key={project.id} repo={project} theme={this.props.theme} />)}
          </div>
          <p><Link to="/projects" style={{color: this.props.theme.text}}>Explore all projects and documentation</Link></p>
          <p>AI-assisted development. Each project links to its changes, test notes and a screenshot.</p>
        </section>
        <Skills theme={this.props.theme} />
        <Footer theme={this.props.theme} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Home;
