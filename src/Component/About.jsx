import React from 'react';
import sam from '../Component/sam.jpeg'
const About = () => {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            Passionate frontend developer with 3+ month of experience creating 
            responsive and user-friendly web applications. I love turning complex 
            problems into simple, beautiful designs.
          </p>
          <p>
            When I'm not coding, you can find me exploring new technologies, 
            contributing to open-source projects, or enjoying outdoor activities.
          </p>
        </div>
        <div className="about-image">
        
          <div style ={{
            width: '300px', 
            height: '300px', 
            background: '#ddd', 
            borderRadius: '50%',
            margin: '0% auto' ,
            }}> 
            <img src={sam} alt="" /> 
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;