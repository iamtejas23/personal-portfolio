import React, { useState } from 'react';
import {
  SiGit, SiGithub, SiJenkins, SiApachemaven, SiDocker, SiTerraform, SiAnsible,
  SiKubernetes, SiArgo, SiAmazonaws, SiPrometheus, SiGrafana,
} from 'react-icons/si';
import { TbFileText, TbBrandGithub } from 'react-icons/tb';
import loco from '../../assets/train-loco.webp';
import coach from '../../assets/train-coach.webp';
import wheel from '../../assets/train-wheel.webp';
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

// Axle positions in metres from the left edge of each render, matching the 3D model.
const LOCO_AXLES = [2.05, 3.6, 5.15, 9.05, 10.6, 12.15];
const COACH_AXLES = [1.83, 4.27, 7.93, 10.37];

// The wheels are separate images behind the body, so they can turn under fixed axle boxes.
const Wheels = ({ axles }) => axles.map((x) => (
  <span className="axle" key={x} style={{ '--x': x }}>
    <img className="wheel" src={wheel} alt="" width="112" height="112" />
  </span>
));

const Hero = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section className="hero">
      <div className="wrap hero-copy">
        <h1 className="hero-name">
          <span className="hero-deva" lang="mr" aria-hidden="true">तेजस माने</span>{' '}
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
        <div className="hero-track" aria-hidden="true" />
        <div className="train-depart">
          <div
            className="train"
            role="img"
            aria-label="A train called the Tejas Express. Its coaches are pipeline stages: source, build, provision, deploy and observe."
          >
            <div className="loco">
              <span className="loco-beam" />
              <Wheels axles={LOCO_AXLES} />
              <img className="vehicle" src={loco} alt="" width="1420" height="560" fetchpriority="high" />
              <span className="loco-lamp" />
            </div>
            {COACHES.map(({ stage, tools }) => (
              <div className="coach" key={stage}>
                <Wheels axles={COACH_AXLES} />
                <img className="vehicle" src={coach} alt="" width="1220" height="450" />
                <span className="coach-stage">
                  {stage}
                  {tools.map(([Icon, color], i) => <Icon key={i} style={{ color }} aria-hidden="true" />)}
                </span>
              </div>
            ))}
          </div>
        </div>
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
