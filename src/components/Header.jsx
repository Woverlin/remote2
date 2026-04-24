import React from 'react';

const Header = ({ title = "Micro-Frontend App" }) => {
  return (
    <header style={{
      backgroundColor: '#282c34',
      padding: '20px',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ margin: 0, fontSize: '24px' }}>{title}</h1>
      <nav>
        <ul style={{
          listStyleType: 'none',
          margin: 0,
          padding: 0,
          display: 'flex',
          gap: '20px'
        }}>
          <li><a href="#" style={{ color: '#61dafb', textDecoration: 'none' }}>Home1</a></li>
          <li><a href="#" style={{ color: 'white', textDecoration: 'none' }}>About</a></li>
          <li><a href="#" style={{ color: 'white', textDecoration: 'none' }}>Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
