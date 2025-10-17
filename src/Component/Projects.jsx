import React from 'react';
import img from '../Component/Pen.jpg'
import Awa from '../Component/Rat.jpg'
import Tayo from '../Component/Pig.jpg'
import Pro from '../Component/som.jpg'
const Projects = () => {
  const projects = [
    {
      title: 'Samuel Culinary Website',
      description: 'A fully responsive e-commerce platform Where you can check out my website built with HTML,CSS and Javascript',
      technologies: ['HTML', 'CSS'],
      image: img,
      demoLink: 'https://oladelesamuel2009-glitch.github.io/Samuels-Restaurant-1/',
      codeLink: '#'
    },
    {
      title: 'MY-Planet Website',
      description: 'A simple HTML, Javascript and CSS Interactive ans Responsive Website  ',
      technologies: ['HTML', 'CSS'],
      image: Awa,
      
      demoLink: 'https://oladelesamuel2009-glitch.github.io/My-Planet/',
      codeLink: '#'
    },
    {
      title: 'Movie-Hub Demo Website',
      description: 'A Simple HTML & CSS website beginners would love',
      technologies: ['React', 'API Integration',],
      imag: Pro,
      
      demoLink: 'https://oladelesamuel2009-glitch.github.io/moviehub/',
      codeLink: '#'
    }
  ];

  return (
    <section id="projects" className="section">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image">
                           <img 
              src={project.image} 
              
              className="grid-image"
            />

            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.demoLink} className="project-link">Live Demo</a>
                <a href={project.codeLink} className="project-link" onClick="alert: You cant see my code">View Code</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;