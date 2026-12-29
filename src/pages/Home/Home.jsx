import React from 'react';
import './home.css';
import Hero from '../../components/Hero/Hero';
import Projects from '../../components/Projects/Projects';
import Skills from '../../components/Skills/Skills';
import LiveShell from '../../components/LiveShell/LiveShell';
import useSEO from '../../hooks/useSEO';
import { ROUTE_SEO } from '../../seo/seoConfig';

const Home = () => {
  useSEO({
    ...ROUTE_SEO['/'],
  });

  return (
    <>
      <Hero />
      <section className="intro">
        <div className="wrap intro-grid">
          <div>
            <h2 className="section-title">Ask the terminal</h2>
            <p>
              On the DevOps side my stack spans <strong>AWS</strong>, <strong>Kubernetes</strong>,{' '}
              <strong>Terraform</strong>, <strong>Docker</strong>, and <strong>Jenkins</strong>, with{' '}
              <strong>React</strong> and <strong>Next.js</strong> for the frontend.
            </p>
            <p>Type a command to look around, or pick one below the prompt.</p>
          </div>
          <LiveShell />
        </div>
      </section>
      <Projects />
      <Skills />
    </>
  );
};

export default Home;
