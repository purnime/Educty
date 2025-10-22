import React, { useState } from 'react';
import './Campas.css';
import gallery_1 from '../../assets/gallery-1.png';
import gallery_2 from '../../assets/gallery-2.png';
import gallery_3 from '../../assets/gallery-3.png';
import gallery_4 from '../../assets/gallery-4.png';
import pm_1 from '../../assets/pm-1.jpeg';
import pm_2 from '../../assets/pm-2.jpg';
import pm_3 from '../../assets/pm-3.jpg';
import white_arrow from '../../assets/white-arrow.png';

const Campus = () => {
  const [showMore, setShowMore] = useState(false);

  const handleToggle = () => {
    setShowMore(!showMore);
  };

  return (
    <div className='Photos'> 
      <p>Gallery</p>
      <h2>Campus Photos</h2>
      <div className='campus'>
        <div className='gallery'>
          <img src={gallery_1} alt="Campus 1" />
          <img src={gallery_2} alt="Campus 2" />
          <img src={gallery_3} alt="Campus 3" />
          <img src={gallery_4} alt="Campus 4" />

          {showMore && (
            <>
              <img src={pm_1} alt="pm 1" />
              <img src={pm_2} alt="pm 2" />
              <img src={pm_3} alt="pm 3" />
            </>
          )}
        </div>

        <button className='btn dark-btn' onClick={handleToggle}>
          {showMore ? 'Show less' : 'See more here'} <img src={white_arrow} alt="" />
        </button>
      </div>
    </div>
  );
};

export default Campus;
