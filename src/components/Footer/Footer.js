import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TbBrandGithub, TbBrandLinkedin, TbBrandTwitter, TbBrandInstagram, TbMail } from 'react-icons/tb';
import StationClock from '../StationClock/StationClock';
import './footer.css';

const SOCIALS = [
  { href: 'https://github.com/iamtejas23', icon: TbBrandGithub, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/iamtejas23/', icon: TbBrandLinkedin, label: 'LinkedIn' },
  { href: 'https://twitter.com/IamTejas23', icon: TbBrandTwitter, label: 'Twitter' },
  { href: 'https://www.instagram.com/iamtejas23/', icon: TbBrandInstagram, label: 'Instagram' },
];

const Footer = () => {
  const { pathname } = useLocation();

  return (
    <footer className="site-footer">
      <div className="wrap">
        {pathname !== '/contact/' && (
          <div className="footer-cta">
            <h2 className="section-title">Need a pipeline that runs on time?</h2>
            <Link to="/contact/" className="btn btn-solid"><TbMail aria-hidden="true" /> Contact me</Link>
          </div>
        )}
        <div className="footer-row">
          <StationClock />
          <ul className="footer-socials">
            {SOCIALS.map(({ href, icon: Icon, label }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true" /> {label}</a>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} Tejas Mane. Built with React.</p>
      </div>
    </footer>
  );
};

export default Footer;
