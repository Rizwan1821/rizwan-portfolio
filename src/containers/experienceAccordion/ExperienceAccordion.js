import React from "react";
import ExperienceCard from "../../components/experienceCard/ExperienceCard.js";
import "./ExperienceAccordion.css";

export default function ExperienceAccordion({ sections, theme }) {
  return (
    <div className="experience-accord">
      {sections.map(({ title, experiences }) => (
        <details className="accord-panel" key={title} name="experience">
          <summary style={{ borderColor: theme.headerColor, color: theme.text }}>{title}</summary>
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.company + experience.title}
              index={index}
              totalCards={experiences.length}
              experience={experience}
              theme={theme}
            />
          ))}
        </details>
      ))}
    </div>
  );
}
