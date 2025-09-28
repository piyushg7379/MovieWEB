import React from 'react'

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  textAlign: 'center',
  backgroundColor: '[rgba(0,0,0,.9)]',
  fontFamily: 'sans-serif',
};

const headingStyle = {
  fontSize: '2rem',
  marginBottom: '1rem',
  color: '#343a40',
};

const textStyle = {
  fontSize: '1.2rem',
  color: '#6c757d',
};

const gifStyle = {
  marginTop: '2rem',
  maxWidth: '100%',
  height: 'auto',
  borderRadius: '8px',
};

const Notfound = () => {
  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>404 - Page Not Found 🤷‍♀️</h1>
      <p style={textStyle}>
        Oops! Looks like you're lost. The page you are looking for doesn't exist.
      </p>
      <img
        src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdDkza3J0cjR0OHZ6c3g0enR1azI3c2YyMXVtcG05d25ua2x0b3hhaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7aTskHEUdgCQAXde/giphy.gif"
        alt="Confused John Travolta GIF"
        style={gifStyle}
      />
    </div>
  );
};

export default Notfound