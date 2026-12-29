import React from 'react';
import {
  SiGithub, SiDocker, SiJenkins, SiTerraform, SiAnsible, SiKubernetes, SiPrometheus, SiGrafana,
  SiAmazonec2, SiAmazons3, SiAmazonrds, SiAmazonroute53, SiAmazoneks, SiAwsorganizations, SiAwslambda,
  SiNodedotjs, SiExpress, SiGraphql, SiPostman, SiMongodb, SiMysql, SiPostgresql,
  SiHtml5, SiCss3, SiJavascript, SiReact, SiNextdotjs, SiGatsby, SiRedux, SiVuedotjs, SiNpm,
} from 'react-icons/si';
import { TbApi, TbCloudLock, TbLoadBalancer, TbStack2 } from 'react-icons/tb';
import './Skills.css';

const LINES = [
  {
    title: 'DevOps',
    skills: [
      [SiGithub, '#f5f5f5', 'Git / GitHub'],
      [SiDocker, '#40aaf8', 'Docker'],
      [SiJenkins, '#ee6458', 'Jenkins'],
      [SiTerraform, '#a07bf7', 'Terraform'],
      [SiAnsible, '#f55353', 'Ansible'],
      [SiKubernetes, '#6a97f5', 'Kubernetes'],
      [SiPrometheus, '#f57052', 'Prometheus'],
      [SiGrafana, '#ff8a3d', 'Grafana'],
    ],
  },
  {
    title: 'AWS',
    skills: [
      [SiAmazonec2, '#ffa238', 'EC2'],
      [SiAmazons3, '#74c253', 'S3'],
      [SiAmazonrds, '#7c9cf8', 'RDS'],
      [TbCloudLock, '#ad87ff', 'VPC'],
      [SiAmazonroute53, '#ad87ff', 'Route 53'],
      [TbStack2, '#f3699f', 'CloudFormation'],
      [SiAmazoneks, '#ffa238', 'EKS'],
      [SiAwsorganizations, '#f3699f', 'Organizations'],
      [TbLoadBalancer, '#ad87ff', 'Load balancer'],
    ],
  },
  {
    title: 'Backend',
    skills: [
      [SiNodedotjs, '#6dbb6b', 'Node.js'],
      [SiExpress, '#f5f5f5', 'Express'],
      [TbApi, '#8fb0ff', 'REST APIs'],
      [SiGraphql, '#f35cc5', 'GraphQL'],
      [SiAwslambda, '#ffa238', 'Serverless'],
      [SiPostman, '#ff8052', 'Postman'],
      [SiMongodb, '#66c566', 'MongoDB'],
      [SiMysql, '#78b0dc', 'MySQL'],
      [SiPostgresql, '#74a8d8', 'PostgreSQL'],
    ],
  },
  {
    title: 'Frontend',
    skills: [
      [SiHtml5, '#f56e47', 'HTML5'],
      [SiCss3, '#46a3e8', 'CSS3'],
      [SiJavascript, '#f2d83c', 'JavaScript'],
      [SiReact, '#61dafb', 'React'],
      [SiNextdotjs, '#f5f5f5', 'Next.js'],
      [SiVuedotjs, '#52c98f', 'Vue.js'],
      [SiGatsby, '#b081e6', 'Gatsby'],
      [SiRedux, '#a985ec', 'Redux'],
      [SiNpm, '#f16362', 'npm'],
    ],
  },
];

const Skills = () => (
  <section className="skills" id="skills">
    <div className="wrap">
      <h2 className="section-title">Skills</h2>
      {LINES.map(({ title, skills }) => (
        <div key={title} className="skill-line">
          <h3>{title}</h3>
          <ul>
            {skills.map(([Icon, iconColor, label]) => (
              <li key={label}>
                <span className="skill-node"><Icon style={{ color: iconColor }} aria-hidden="true" /></span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
