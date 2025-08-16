import React from 'react'
import TopCategoriesdata  from '../../DB/TopCategoriesData'
import Slider from "react-slick";


const TopCategoryCard = () => {
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1100,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 750,
        settings: {
          slidesToShow: 1,
        }
      },
    ]
  };
  return (
    <>
    <Slider {...settings}> 
      {
        TopCategoriesdata.map((item,index) => {
          return (
              <div className='box product' key={index}>
                <div className='nametop d_flex'>
                  <span className='tleft'>{item.name}</span>
                  <span className='tright'>{item.desc}</span>
                </div>
                <div className='img'>
                  <img src={item.cover} alt='' />
                </div>
              </div>
          )
        })
      }
      </Slider>
    </>
  )
}

export default TopCategoryCard
