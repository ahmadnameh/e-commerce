import React from "react";
import "./contactStyle.css";

const Contact = () => {
  return(
    <>
      <div className="contact container">
        <div>
          <h2>Contact US</h2>
          <p>Need to get in touch with us? Either fill out the form with your inquiry or find the 
            <a href="mailto:a"> Email</a> you would like to contact below
          </p>
        </div>
        <div className="contactForm">
          <div className="c_flex">
            <div>
              <label>first name</label><br/>
              <input type="text" />
            </div>
            <div>
              <label>last name</label><br/>
              <input type="text" />
            </div>
          </div>
            <label>Email</label><br/>
            <input type="email"/><br/>
            <label>what can we help you with?</label><br/>
            <textarea></textarea>
            <button>Submit</button>
        </div>
      </div>
    </>
  )
}
export default Contact;