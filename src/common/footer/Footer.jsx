import React from 'react'
import { NavLink } from "react-router-dom";
import "./footer.css"
import { FaGooglePlay , FaAppStore  } from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <footer>
        <div className='subscribe'>
          <h3>Subscribe Now To Get Our Updates</h3>
          <input type='email' placeholder='Your Email'/>
          <button>Send Now</button>
        </div>
        <div className="container footerGrid">
          <div className="box">
            <h1>Bonik</h1>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Est veniam iste, illo non architecto in,
              quas cupiditate odio aliquam, veritatis distinctio quo. Iure fugit, dolorem earum nobis repudiandae nesciunt hic!
            </p>
            <div className='icon d_flex'>
              <div className='img d_flex'>
                <FaGooglePlay />
                <span>Google Play</span>
              </div>
              <div className='img d_flex'>
                <FaAppStore />
                <span>App Store</span>
              </div>
            </div>
          </div>
          <div className='box'>
            <h2>About Us</h2>
            <ul>
              <li>Careers</li>
              <li>Our Stores</li>
              <li>Our Cares</li>
              <li>Terms & Conditions</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div className="box">
            <h2>Quicklinks</h2>
            <ul>
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/offers">Offers</NavLink></li>
              <li><NavLink to="/faq">FAQs</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li> 
            </ul>
          </div>

          <div className='box'>
            <h2>Contact Us</h2>
            <ul>
              <li>70 Washington Square South, New York, NY 10012, United States </li>
              <li>Email: uilib.help@gmail.com</li>
              <li>Phone: +1 1123 456 780</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
