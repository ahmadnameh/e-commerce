import React from 'react'
import { FaCaretRight } from "react-icons/fa";
import NewArrivalCard from "./NewArrivalCard"


const NewArrivals = () => {
  return (
    <>
      <section className='newarrivals background'>
        <div className='container'>
          <div className='heading d_flex'>
            <div className='heading-left row f_flex'>
              <img src="./images/new.png" alt="" />
              <h2>New Arrivals</h2>
            </div>
            <div className='heading-right viewAll'>
              <span>View all</span>
              <FaCaretRight />
            </div>
          </div>
          <NewArrivalCard />
        </div>
      </section>
    </>
  )
}

export default NewArrivals
