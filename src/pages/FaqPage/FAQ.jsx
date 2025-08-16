import React from 'react'
import { AiFillMessage } from "react-icons/ai";
import { TbCube } from "react-icons/tb";
import { LiaWalletSolid } from "react-icons/lia";
import { PiHeadphones } from "react-icons/pi";
import Qestions from '../../Componnents/FAQ/Qestions'
import "../../Componnents/FAQ/FaqStyle.css";

const FAQ = () => {
  return (
    <div className='FAQ container'>
      <h2>FAQs</h2>
      <h3>
        Question? 
        <span>Look here</span>
      </h3>
      <div>
      
        <div className='questions'>
          <Qestions />
        </div>
        <div>
            <AiFillMessage />
            <h4>You have different questions?</h4>
            <p>Our team will answer all your questions.<br/>
            We ensure a quick response.</p>
            <button>
              Contact Us
            </button>
        </div>
      </div>


      <div className='features'>
        <div>
          <span><TbCube /></span>
          <div>
            <h4>Free Shipping</h4>
            <p>Free sshipping for order above $50</p>
          </div>
        </div>

        <div>
          <span><LiaWalletSolid /></span>
          <div>
            <h4>Flexible Payment</h4>
            <p>Multiple secure payment options</p>
          </div>
        </div>

        <div>
          <span><PiHeadphones /></span>
          <div>
            <h4>24x7 Support</h4>
            <p>We support online all days</p>
          </div>
        </div>
      </div>
      
    </div>

  )
}

export default FAQ
