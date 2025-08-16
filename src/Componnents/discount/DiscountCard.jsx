import React from 'react'
import DiscountData from "../../DB/DiscountData.js"
import Slider from "react-slick";

const DiscountCard = () => {
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,

  responsive: [
    {
      breakpoint: 1250,
      settings: {
        slidesToShow: 5
      }
    },
    {
      breakpoint: 1000,
      settings: {
        slidesToShow: 4
      }
    },
    {
      breakpoint: 800,
      settings: {
        slidesToShow: 3
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2
      }
    },
  ]
  };

  return (
    <>
      <Slider {...settings}>
      {DiscountData.map((item,index) => {
        return(
          <div className="product" key={index}>
            <div className='box'>
              <div className='img'>
                <img src={item.cover} alt='' width='100%'/>
              </div>
              <h4>{item.name}</h4>
              <span>{item.price}</span>
            </div>
          </div>
        )
      })}
      </Slider>
    </>
  )
}

export default DiscountCard
