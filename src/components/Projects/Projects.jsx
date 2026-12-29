import React, { useState } from 'react';
import { flushSync } from 'react-dom';
import {
  SiGithub, SiGit, SiJenkins, SiAnsible, SiApachemaven, SiApachetomcat, SiSonarqube, SiDocker,
  SiArgo, SiKubernetes, SiAmazonaws, SiTerraform, SiAmazonec2, SiAmazonrds, SiNextdotjs, SiReact,
} from 'react-icons/si';
import { TbArrowUpRight, TbBox, TbLoadBalancer } from 'react-icons/tb';
import RouteMap from '../RouteMap/RouteMap';
import airbnb from '../../assets/project-airbnb.webp';
import thunder from '../../assets/project-thunder.webp';
import zomato from '../../assets/project-zomato.webp';
import rapidquest from '../../assets/project-rapidquest.webp';
import './Projects.css';

const stop = (icon, color, name, does) => ({ icon, color, name, does });
const GITHUB = stop(SiGithub, '#f5f5f5', 'GitHub', 'Push code');
const JENKINS = stop(SiJenkins, '#ee6458', 'Jenkins', 'Run pipeline');

const projectsData = [
  {
    id: 5,
    name: 'Netflix CI/CD Pipeline',
    description: 'End-to-end CI/CD pipeline automating build, test, and deploy for a Netflix-style app.',
    link: 'https://www.linkedin.com/posts/iamtejas23_netflixtech-devops-cicd-activity-7214626995161210880-VJFQ?utm_source=share&utm_medium=member_desktop',
    category: 'DevOps',
    stops: [
      GITHUB,
      stop(SiApachemaven, '#f1536a', 'Maven', 'Build'),
      JENKINS,
      stop(SiSonarqube, '#62a7ec', 'SonarQube', 'Check quality'),
      stop(SiAnsible, '#f55353', 'Ansible', 'Configure'),
      stop(SiApachetomcat, '#e5bf45', 'Tomcat', 'Serve on EC2'),
    ],
  },
  {
    id: 6,
    name: 'Docker CI/CD Pipeline',
    description: 'Automated CI/CD pipeline for Dockerized applications with Jenkins and AWS.',
    link: 'https://www.linkedin.com/posts/iamtejas23_devops-cicd-docker-activity-7217474136330162176-RbDP?utm_source=share&utm_medium=member_desktop',
    category: 'DevOps',
    stops: [
      GITHUB,
      JENKINS,
      stop(SiDocker, '#40aaf8', 'Docker', 'Create image'),
      stop(SiDocker, '#f5f5f5', 'Docker Hub', 'Store image'),
      stop(TbBox, '#8fb0ff', 'Container', 'Run the app'),
    ],
  },
  {
    id: 7,
    name: 'ArgoCD GitOps on AWS',
    description: 'GitOps-driven continuous deployment with ArgoCD and kOps on AWS Kubernetes.',
    link: 'https://www.linkedin.com/posts/iamtejas23_gitops-argocd-kops-activity-7222513866822344705-8SO-?utm_source=share&utm_medium=member_desktop',
    category: 'DevOps',
    stops: [
      stop(SiGit, '#f46b55', 'Git', 'Declare state'),
      stop(SiArgo, '#ff8142', 'Argo CD', 'Sync changes'),
      stop(SiKubernetes, '#6a97f5', 'Kubernetes', 'kOps cluster'),
      stop(SiAmazonaws, '#ffa238', 'AWS', 'Worker nodes'),
    ],
  },
  {
    id: 8,
    name: 'Terraform Three-Tier Infra',
    description: 'Three-tier architecture on AWS using Terraform IaC and Jenkins automation, reducing setup time by 40%.',
    link: 'https://www.linkedin.com/posts/iamtejas23_devops-terraform-infrastructureascode-activity-7228700736308600832-z8TB?utm_source=share&utm_medium=member_desktop',
    category: 'DevOps',
    stops: [
      GITHUB,
      JENKINS,
      stop(SiTerraform, '#a07bf7', 'Terraform', 'Provision'),
      stop(TbLoadBalancer, '#ad87ff', 'Load balancer', 'Web tier'),
      stop(SiAmazonec2, '#ffa238', 'EC2', 'App tier'),
      stop(SiAmazonrds, '#7c9cf8', 'RDS', 'Data tier'),
    ],
  },
  {
    id: 1,
    name: 'Airbnb Clone',
    description: 'Full-featured Airbnb clone built with Next.js: search, listings, and booking UI.',
    image: airbnb,
    link: 'https://github.com/iamtejas23/air-bnb-clone',
    category: 'Frontend',
    tech: { icon: SiNextdotjs, name: 'Next.js' },
  },
  {
    id: 2,
    name: 'Thunder Security App',
    description: 'React Native mobile security application with real-time monitoring.',
    image: thunder,
    link: 'https://github.com/iamtejas23/thunder',
    category: 'Mobile',
    tech: { icon: SiReact, name: 'React Native' },
  },
  {
    id: 3,
    name: 'Zomato Clone',
    description: 'Pixel-perfect Zomato food delivery clone built with React.js.',
    image: zomato,
    link: 'https://github.com/iamtejas23/react-zomato-clone',
    category: 'Frontend',
    tech: { icon: SiReact, name: 'React' },
  },
  {
    id: 4,
    name: 'RapidQuest Dashboard',
    description: 'Analytics dashboard UI built with React.js: charts, KPIs, and data tables.',
    image: rapidquest,
    link: 'https://github.com/iamtejas23/rapidquest',
    category: 'Frontend',
    tech: { icon: SiReact, name: 'React' },
  },
];

export { projectsData };

const FILTERS = ['All', 'DevOps', 'Frontend', 'Mobile'];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? projectsData : projectsData.filter((p) => p.category === filter);
  const pipelines = visible.filter((p) => p.stops);
  const apps = visible.filter((p) => p.image);

  const choose = (name) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || calm) { setFilter(name); return; }
    document.startViewTransition(() => flushSync(() => setFilter(name)));
  };

  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <div className="projects-head">
          <h2 className="section-title">Projects</h2>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                className="project-filter"
                onClick={() => choose(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {pipelines.map((project) => (
          <article key={project.id} className="pipeline" style={{ viewTransitionName: `project-${project.id}` }}>
            <div className="pipeline-copy">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">
                Read the write-up<span className="sr-only"> for {project.name}</span>
                <TbArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <RouteMap stops={project.stops} label={`${project.name} stages`} />
          </article>
        ))}

        {apps.length > 0 && (
          <div className="apps">
            {apps.map(({ id, name, description, image, link, tech: { icon: Icon, name: techName } }) => (
              <a
                key={id}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="app"
                style={{ viewTransitionName: `project-${id}` }}
              >
                <span className="app-art">
                  <img src={image} alt="" loading="lazy" decoding="async" width="720" height="720" />
                </span>
                <h3>{name}</h3>
                <p>{description}</p>
                <span className="app-tech"><Icon aria-hidden="true" /> {techName}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
