import React from 'react';
import './Contact.css';

const Contactus = () => {
  return (
    <div className="purnime">
      <p>Contact Us</p>
      <h2>Get in Touch</h2>

      <div className="contact">
        <div className="contact-col">
          <div>
            <h3>Send Us a Message</h3>
            <p>
              Whether you’re a curious student, a concerned parent, or just exploring your learning options, our team is always ready to assist you. 
              We believe in building strong, supportive connections — because at Educity your success is our mission.<br/>
            </p>
          </div>
          <ul>
          <li><strong>Email:</strong> contacteducity@gmail.com</li>
          <li><strong>Phone:</strong> 077 913 1706</li>
          <li><strong>Address:</strong>Elivila Road,Hettirippuwa, Lihiriyagama</li>
          </ul>
          
        </div>
        <div className='contact-col'>
          <form >
            <label>Your name</label>
            <input type='text' name='name' placeholder='Enter your name' required></input>
            <label>Phone number</label>
            <input type='tel' name='phone' placeholder='Enter your phone number' required></input>
            <label>Right your message here</label>
            <textarea name='message' rows='6' placeholder='Enter your message'></textarea>
            <button type='submit' className='btn dark-btn'>Submit now</button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Contactus;
