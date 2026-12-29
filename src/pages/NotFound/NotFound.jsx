import React from 'react';
import { Link } from 'react-router-dom';
import { TbHome } from 'react-icons/tb';
import useSEO from '../../hooks/useSEO';
import './NotFound.css';
import { ROUTE_SEO } from '../../seo/seoConfig';

const NotFound = () => {
  useSEO({
    ...ROUTE_SEO['/404'],
  });

  return (
    <section className="not-found">
      <div className="wrap">
        <svg className="not-found-signal" viewBox="0 0 120 300" aria-hidden="true">
          <path d="M54 170h12v130H54z" fill="#262628" />
          <rect x="18" y="4" width="84" height="172" rx="16" fill="#262628" />
          <circle className="signal-red" cx="60" cy="48" r="26" fill="#ff4038" />
          <circle cx="60" cy="126" r="26" fill="#10231a" />
        </svg>
        <div>
          <h1>This page isn’t here</h1>
          <p>Error 404. The link may be outdated, or the address may be mistyped.</p>
          <Link className="btn btn-solid" to="/"><TbHome aria-hidden="true" /> Back to home</Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
