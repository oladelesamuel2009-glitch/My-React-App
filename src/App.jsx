import React from 'react';
import './App.css';
import Header from './Component/Header';
import Hero from './Component/Hero';
import About from './Component/About';
import Projects from './Component/Projects';
import Skills from './Component/Skills';
import Contact from './Component/Contact';
import Footer from './Component/Footer';
import { BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
       
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      
    </div>

  );
}

export default App;