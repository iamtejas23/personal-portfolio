import React from 'react';
import './PageBoard.css';

/** Station-board page header: Marathi above English, as on the platform. */
const PageBoard = ({ marathi, title, children }) => (
  <header className="page-board">
    <div className="wrap">
      <h1>
        <span lang="mr" aria-hidden="true">{marathi}</span>{' '}
        {title}
      </h1>
      {children && <p>{children}</p>}
    </div>
  </header>
);

export default PageBoard;
