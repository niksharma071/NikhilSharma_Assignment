import React from 'react';
import Content from './Content';
import AboutCard from './AboutCard';
import AboutGroupCard from './AboutGroupCard';

function About() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-[32px] py-12 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        <div className="flex flex-col gap-8">
          <Content />
          <AboutCard />
        </div>

        <div className="flex items-center justify-center lg:justify-end w-full">
          <AboutGroupCard />
        </div>

      </div>
      
    </section>
  );
}

export default About;