import React from 'react';
import DarkModeToggle from './DarkModeToggle';
import './Footer.css';

const links = [
  { name: 'GitHub', url: 'https://github.com/satwik' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/satwik' },
  { name: 'Portfolio', url: 'https://satwik-portfolio.com' },
];

const Footer: React.FC = () => (
  <footer className="footer">
    <div className="footer-links">
      {links.map(link => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          {link.name}
        </a>
      ))}
    </div>
    <div className="footer-author">
      Made with <span role="img" aria-label="love">❤️</span> by Satwik
    </div>
    <DarkModeToggle />
    <div className="footer-copyright">
      &copy; {new Date().getFullYear()} Satwik. All rights reserved.
    </div>
  </footer>
);

export default Footer;