import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'



const About = () => {
  return (
    <div className='about'>
      <div className='about__left'>
        <img src={about_img} alt="" className='about_img'/>
        <img src={play_icon} alt="" className='play_icon'/>
      </div>

      <div className='about__right'>
        <h3>About Univercity</h3>
        <h2>Nurturning Tomorrow's Leaders Today</h2>
        <p>Universities are essential for cultivating future leaders. They achieve this by offering rigorous academic programs, fostering critical thinking, and promoting research. This approach equips students with the knowledge and skills to tackle global challenges and instills a sense of civic responsibility, preparing them to lead and innovate in a changing world.</p>
        <p>Universities are vital institutions dedicated to shaping the leaders of tomorrow. They do this by providing rigorous academic programs, fostering critical thinking, and encouraging groundbreaking research. This comprehensive approach equips students with the knowledge, skills, and ethical perspectives needed to address complex global issues.</p>
        <p>Beyond academics, universities cultivate civic responsibility and intellectual curiosity. By preparing individuals not just for careers, but for impactful roles in society, they ensure that today's students are ready to lead, innovate, and thrive in an ever-changing world.</p>
      </div>
    </div>
  )
}

export default About
