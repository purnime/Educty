import React, { useRef } from "react";
import "./Testimonials.css";
import next_icon from "../../assets/next-icon.png";
import back_icon from "../../assets/back-icon.png";
import user_1 from "../../assets/user-1.png";
import user_2 from "../../assets/user-2.png";
import user_3 from "../../assets/user-3.png";
import user_4 from "../../assets/user-4.png";

const Testimonials = () => {
  const slider = useRef();
  const tx = useRef(0); // ✅ FIXED: useRef to persist value

  const slideForword = () => {
    if (tx.current > -75) {
      tx.current -= 25;
      slider.current.style.transform = `translateX(${tx.current}%)`;
    }
  };

  const slideBackword = () => {
    if (tx.current < 0) {
      tx.current += 25;
      slider.current.style.transform = `translateX(${tx.current}%)`;
    }
  };

  return (
    <div className="Testimonial">
      <p>Testimonials</p>
      <h2>What Student Says</h2>
      <div className="students">
        <img src={next_icon} alt="next" className="next-btn" onClick={slideForword} />
        <img src={back_icon} alt="back" className="back-btn" onClick={slideBackword} />
        <div className="slider">
          <ul ref={slider}>
            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user_1} alt="user1" />
                  <div>
                    <h3>Chamidu Prabath</h3>
                    <span>Educity Usa</span>
                  </div>
                </div>
                <p>Educity is more than just a learning platform — it's a place where student minds grow, explore, and transform...</p>
              </div>
            </li>
            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user_2} alt="user2" />
                  <div>
                    <h3>Chamika Prabath</h3>
                    <span>Educity Usa</span>
                  </div>
                </div>
                <p>Educity is more than just a learning platform — it's a place where student minds grow, explore, and transform...</p>
              </div>
            </li>
            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user_3} alt="user3" />
                  <div>
                    <h3>Lahiru Kalhara</h3>
                    <span>Educity Usa</span>
                  </div>
                </div>
                <p>Educity is more than just a learning platform — it's a place where student minds grow, explore, and transform...</p>
              </div>
            </li>
            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user_4} alt="user4" />
                  <div>
                    <h3>Purnime Prathibha</h3>
                    <span>Educity Usa</span>
                  </div>
                </div>
                <p>Educity is more than just a learning platform — it's a place where student minds grow, explore, and transform...</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
