import React from 'react';

const Skills = () => {
  const skills = [
    { name: 'HTML', level: 90 },
    { name: 'CSS', level: 85 },
    { name: 'React', level: 60 },
    { name: 'Github Hosting', level: 90 },
    { name: 'Vercel Hosting', level: 75 },
    { name: 'Responsive Design', level: 50 }
  ];

  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <h3>{skill.name}</h3>
            <div className="skill-bar">
              <div 
                className="skill-progress"
                style={{ 
                  width: `${skill.level}%`,
                  height: '5px',
                  background: '#3498db',
                  marginTop: '10px'
                }}
              ></div>
            </div>
            <span>{skill.level}%</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;