import React, { useState } from 'react';
import './hero.css';
import hero from '../../assets/hero.png';
import dark_arrow from '../../assets/dark_arrow.png';

const Hero = () => {
  const [showMore, setShowMore] = useState(false);

  const handleToggle = () => {
    setShowMore(!showMore);
  };

  return (
    <div className='hero'>
      <div className='hero-text'>
        <h1>We ensure the better education for a better world</h1>
        <p>
          At Educity, we are committed to providing better education that empowers individuals and transforms communities.
        </p>

        {showMore && (
          <div className='more-text'>
            <p>
              We believe that quality learning is the foundation of a better world — one where knowledge, creativity, and critical thinking lead to lasting progress.
              Our mission is to create an inclusive and inspiring educational environment that equips learners with the skills and confidence to shape a brighter future.
            </p>
          </div>
        )}

        <button className='btn' onClick={handleToggle}>
          {showMore ? 'Show less' : 'Explore more'} <img src={dark_arrow} alt="" />
        </button>
      </div>
    </div>
  );
};

export default Hero;
