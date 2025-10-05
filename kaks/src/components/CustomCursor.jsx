import React, { useState, useEffect } from 'react';

const CustomCursor = () => {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const updateCursor = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateCursor);
    return () => window.removeEventListener('mousemove', updateCursor);
  }, []);

  return (
    <>
      <div 
        className="cursor-dot" 
        style={{ 
          transform: `translate3d(${cursorPos.x - 4}px, ${cursorPos.y - 4}px, 0)` 
        }}
      />
      <div 
        className="cursor-outline" 
        style={{ 
          transform: `translate3d(${cursorPos.x - 15}px, ${cursorPos.y - 15}px, 0)` 
        }}
      />
    </>
  );
};

export default CustomCursor;
