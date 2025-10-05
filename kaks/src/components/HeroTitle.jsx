import React, { memo } from 'react';
import SplitText from './SplitText';

const HeroTitle = memo(() => {
  return (
    <h1 className="hero-title">
      <SplitText
        text="Kaksya"
        className="text-9xl font-semibold text-center"
        delay={100}
        duration={0.6}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 40, y: 40 }}
        to={{ opacity: 10, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
      />
      <span className="title-accent">शास्त्र</span>
    </h1>
  );
});

HeroTitle.displayName = 'HeroTitle';
export default HeroTitle;
