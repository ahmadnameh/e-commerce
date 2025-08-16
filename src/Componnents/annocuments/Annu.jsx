import React from 'react'
import { RiSecurePaymentFill , RiDiscountPercentFill } from "react-icons/ri";
import { BiSupport } from "react-icons/bi";
import { FaCheckSquare , FaQuestionCircle } from "react-icons/fa";
import "./annu.css"

const Annu = () => {
  return (
    <>
      <section className='annouc background'>
        <div className="container d_flex">
          <div>
            <h3>
              why using our website 
              <span><FaQuestionCircle /></span>
            </h3>
            <ul>
              <li>
                <RiSecurePaymentFill />
                Enjoy fast and secure checkout for a hassle-free shopping experience
              </li>

              <li>
                <RiDiscountPercentFill />
                Get exclusive discounts and deals only available on our platform
              </li>
              
              <li>
                <BiSupport />
                Shop with confidence thanks to our reliable customer support and easy returns
              </li>
              
              <li>
                <FaCheckSquare />
                Discover a wide range of high-quality products at affordable prices
              </li>
            </ul>
          </div>
          <div className='img' >
            <img src='./images/21726902_6509982.png' alt="pic"/>
          </div>
        </div>
      </section>
    </>
  )
}

export default Annu
