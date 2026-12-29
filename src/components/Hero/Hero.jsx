import React, { useState } from 'react';
import {
  SiGit, SiGithub, SiJenkins, SiApachemaven, SiDocker, SiTerraform, SiAnsible,
  SiKubernetes, SiArgo, SiAmazonaws, SiPrometheus, SiGrafana,
} from 'react-icons/si';
import { TbFileText, TbBrandGithub } from 'react-icons/tb';
import figure from '../../assets/tejas-cutout.webp';
import ResumeViewer from '../ResumeViewer/ResumeViewer';
import './Hero.css';

// Each coach is one stage of the pipeline, in the order code travels through it.
const COACHES = [
  { stage: 'Source', tools: [[SiGit, '#f46b55'], [SiGithub, '#f5f5f5']] },
  { stage: 'Build', tools: [[SiJenkins, '#ee6458'], [SiApachemaven, '#f1536a'], [SiDocker, '#40aaf8']] },
  { stage: 'Provision', tools: [[SiTerraform, '#a07bf7'], [SiAnsible, '#f55353'], [SiAmazonaws, '#ffa238']] },
  { stage: 'Deploy', tools: [[SiKubernetes, '#6a97f5'], [SiArgo, '#ff8142']] },
  { stage: 'Observe', tools: [[SiPrometheus, '#f57052'], [SiGrafana, '#ff8a3d']] },
];

const Wheel = () => (
  <svg className="wheel" viewBox="0 0 44 44" aria-hidden="true">
    <circle cx="22" cy="22" r="21" fill="#3a3a3d" />
    <circle cx="22" cy="22" r="14.5" fill="none" stroke="#98989e" strokeWidth="2.5" />
    <path d="M22 8v28M8 22h28" stroke="#98989e" strokeWidth="2.5" />
    <circle cx="22" cy="22" r="4.5" fill="#f5f5f5" />
  </svg>
);

const Bogies = () => (
  <div className="bogies">
    <span><Wheel /><Wheel /></span>
    <span><Wheel /><Wheel /></span>
  </div>
);

const Engine = () => (
  <div className="engine">
    <svg className="engine-body" viewBox="0 0 400 190" aria-hidden="true">
      <defs>
        <linearGradient id="beam" x1="1" x2="0">
          <stop offset="0" stopColor="#ffe9a3" stopOpacity=".6" />
          <stop offset="1" stopColor="#ffe9a3" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M30 108v12L-260 172V62Z" fill="url(#beam)" />
      <path className="engine-panto" d="M226 36 200 18 226 2 M214 2h30" />
      <rect x="196" y="30" width="62" height="8" rx="2" fill="#77777c" />
      <path d="M14 172v-50c0-26 8-42 28-56l30-21c7-5 14-7 24-7h296c4 0 8 4 8 8v126Z" fill="#dcdce0" />
      <path d="M45 78 78 54c4-3 8-4 13-4h23v44H34c2-7 6-12 11-16Z" fill="#1c1c1e" />
      <path d="m62 94 26-44h13L75 94Z" fill="#fff" opacity=".12" />
      <rect x="128" y="50" width="34" height="44" rx="5" fill="#1c1c1e" />
      <path d="M14 132h386v16H14Z" fill="#171718" />
      <circle className="engine-lamp" cx="30" cy="114" r="8" fill="#ffcb1f" />
      <text x="182" y="98" className="engine-name">Tejas Express</text>
      <path d="M4 158h22v14H4z" fill="#5c5c61" />
    </svg>
    <Bogies />
  </div>
);

const Hero = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section className="hero">
      <div className="wrap hero-copy">
        <h1 className="hero-name">
          <span className="hero-deva" lang="mr" aria-hidden="true">तेजस माने</span>
          Tejas Mane
        </h1>
        <p className="hero-lead">
          DevOps engineer in Kolhapur, India. I build cloud infrastructure and CI/CD
          pipelines that ship software faster and break less.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn btn-solid" onClick={() => setResumeOpen(true)}>
            <TbFileText aria-hidden="true" /> View resume
          </button>
          <a className="btn" href="https://github.com/iamtejas23" target="_blank" rel="noopener noreferrer">
            <TbBrandGithub aria-hidden="true" /> Follow on GitHub
          </a>
        </div>
        <p className="hero-status">
          <span aria-hidden="true" /> Open to remote work worldwide
        </p>
      </div>

      <div className="hero-scene">
        <div className="hero-wire" aria-hidden="true" />
        <div className="train-depart">
          <div
            className="train"
            role="img"
            aria-label="A train called the Tejas Express. Its coaches are pipeline stages: source, build, provision, deploy and observe."
          >
            <Engine />
            {COACHES.map(({ stage, tools }) => (
              <div className="coach" key={stage}>
                <div className="coach-body">
                  <span className="coach-door" />
                  <div className="coach-windows">
                    {tools.map(([Icon, color], i) => (
                      <span key={i} className="coach-window"><Icon style={{ color }} aria-hidden="true" /></span>
                    ))}
                  </div>
                  <span className="coach-door" />
                  <span className="coach-stage">{stage}</span>
                </div>
                <Bogies />
              </div>
            ))}
          </div>
        </div>
        <div className="hero-track" aria-hidden="true" />
        <div className="hero-platform" aria-hidden="true" />
        <img
          className="hero-figure"
          src={figure}
          alt="Illustration of Tejas in a yellow shirt, waiting on the platform"
          width="270"
          height="860"
          fetchpriority="high"
        />
      </div>

      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
};

export default Hero;
