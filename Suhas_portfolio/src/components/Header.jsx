import React from 'react';
import { personalInfo } from '../data/portfolioData';

const Header = () => {
  return (
    <header className="site-header">
      <div className="header-content">
        <h1>{personalInfo.name}</h1>
        <h2>{personalInfo.title}</h2>
      </div>
    </header>
  );
};

export default Header;
