import React from 'react'
import NewArrivals from '../../DB/NewArrivalsData'
import "./newarrivalsStyle.css";

const NewArrivalCard = () => {
  return (
    <>
      <div className='newArrivalCard content product'>
        {NewArrivals.map((item,index) => {
          return(
            <div className="box" key={index}>
              <div className='img'>
                <img src={item.cover} alt=''/>
              </div>
              <h4>{item.name}</h4>
              <span>{item.price}</span>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default NewArrivalCard
