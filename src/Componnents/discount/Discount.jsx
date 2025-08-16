import React from 'react'
import { FaCaretRight } from "react-icons/fa";
import DiscountCard from "./DiscountCard"

const Discount = () => {
  return (
    <>
      <section className='disocunt background newarrivals'>
        <div className='container'>
          <div className='heading d_flex'>
            <div className='heading-left row f_flex'>
              <img src="./images/gift.png" alt="" />
              <h2>Big Discounts</h2>
            </div>
            <div className='heading-right row'>
              <span>View all</span>
              <FaCaretRight />
            </div>
          </div>
          <DiscountCard />
        </div>
      </section>
    </>
  )
}

export default Discount
