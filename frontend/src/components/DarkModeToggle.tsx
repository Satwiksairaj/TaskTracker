import React, { useState } from 'react';

const DarkModeToggle: React.FC = () => {
  const [dark, setDark] = useState(false);

  React.useEffect(() => {
    document.body.style.background = dark ? '#181818' : '#fff';
    document.body.style.color = dark ? '#fff' : '#222';
  }, [dark]);

  return (
    <button
      onClick={() => setDark((d) => !d)}
      style={{
        padding: '0.5rem 1rem',
        borderRadius: '20px',
        border: 'none',
        background: dark ? '#444' : '#eee',
        color: dark ? '#fff' : '#222',
        cursor: 'pointer',
        marginTop: '0.5rem',
      }}
      aria-label="Toggle dark mode"
    >
      {dark ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  );
};

export default DarkModeToggle;