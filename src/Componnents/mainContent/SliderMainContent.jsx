import React, { useState } from 'react'
import mainContentSlideData from '../../DB/mainContentSlideData';
import Slider from "react-slick";
import "./mainContentStyle.css";

const SliderMainContent = () => {

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    appendDots: (dots) => {
      return <ul style={{margin:"0px"}}>{dots}</ul>
    }
  };
  return (
    <section className='homeSlide'>
      <div className='container'>
      <Slider {...settings}>
      {mainContentSlideData.map((value,index)=>{
        return (
          <div className='box d_flex top' key={index}>
            <div className='left'>
              <h1>{value.title}</h1>
              <p>{value.desc}</p>
              {/* <button className='btn-primary'>Visit Collections</button> */}
              <button class="animated-button1">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                Visit Collections
              </button>
            </div>
            <div className="right">
              <img src={value.cover} alt=''/>
            </div>
          </div>
        )
      })}
        </Slider>
        </div>
    </section>
  )
}

export default SliderMainContent
