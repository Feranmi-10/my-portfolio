import React from 'react';
import ProjectCard from './ProjectCard';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Fylo Landing Page",
      description: "A Pratical website for front-end course ",
      technologies: ["Html", "Css", "Javascript"],
      image: "/project1.jpg",
      liveUrl: "#",
      githubUrl: "https://feranmi-10.github.io"
    },
    {
      id: 2,
      title: "Regendou Site",
      description: "A simple frontend site used by hospital",
      technologies: ["HTML", "JAVASCRIP", "CSS", ],
      image: "/project2.jpg",
      liveUrl: "#",
      githubUrl: "https://feranmi-10.github.io/gender.github.io/"
    },
    {
      id: 3,
      title: "Guess my Number",
      description: "A web game for guessing random number",
      technologies: ["React", "Vite", "Javascript"],
      image: "/project3.jpg",
      liveUrl: "#",
      githubUrl: "https://feranmi-10.github.io/guess-my-number/"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;