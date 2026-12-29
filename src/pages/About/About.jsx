import React from 'react';
import './About.css';
import useSEO from '../../hooks/useSEO';
import { ROUTE_SEO } from '../../seo/seoConfig';
import PageBoard from '../../components/PageBoard/PageBoard';
import Skills from '../../components/Skills/Skills';
import figure from '../../assets/tejas-cutout.webp';

const PROJECTS = [
  {
    name: 'Terraform Three-Tier Architecture on AWS',
    text: 'Automated a scalable three-tier architecture on AWS using Terraform and Jenkins, and achieved a 40% reduction in setup time.',
  },
  {
    name: 'ArgoCD GitOps with Kubernetes on AWS',
    text: 'Implemented GitOps principles for continuous application deployment using ArgoCD and kOps, improving cluster reliability.',
  },
  {
    name: 'Docker CI/CD Pipeline',
    text: 'Automated build and deployment for a Dockerized application using Jenkins and AWS.',
  },
];

const EDUCATION = [
  { year: '2024', name: 'Master of Computer Applications (MCA)', grade: '9.3 / 10 CGPA' },
  { year: '2022', name: 'Bachelor of Computer Applications (BCA)', grade: '9.03 / 10 CGPA' },
];

const About = () => {
  useSEO({
    ...ROUTE_SEO['/about'],
  });

  return (
    <>
      <PageBoard marathi="माझ्याबद्दल" title="About me" />

      <section className="wrap about-intro">
        <div className="about-text">
          <p className="about-lead">
            I am a passionate <strong>DevOps Engineer</strong> specialising in automation, cloud technologies,
            and container orchestration.
          </p>
          <p>
            My expertise lies in leveraging modern toolchains to accelerate development cycles and
            build resilient, scalable infrastructure.
          </p>
          <p>
            With hands-on experience in <strong>Kubernetes</strong>, <strong>Docker</strong>, <strong>Terraform</strong>,
            and <strong>AWS</strong>, I have streamlined deployment pipelines and implemented
            infrastructure-as-code solutions that reduce setup time by up to 40%.
          </p>
        </div>
        <div className="about-portrait">
          <img src={figure} alt="Illustration of Tejas in a yellow shirt" width="270" height="860" />
        </div>
      </section>

      <section className="wrap about-split">
        <h2 className="section-title">Notable projects</h2>
        <dl>
          {PROJECTS.map(({ name, text }) => (
            <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </section>

      <section className="wrap about-split">
        <h2 className="section-title">Education</h2>
        <ol className="about-education">
          {EDUCATION.map(({ year, name, grade }) => (
            <li key={year}>
              <span className="edu-year">{year}</span>
              <div>
                <h3>{name}</h3>
                <p>Bharati Vidyapeeth Institute of Management, Kolhapur</p>
                <p><strong>{grade}</strong></p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Skills />
    </>
  );
};

export default About;
