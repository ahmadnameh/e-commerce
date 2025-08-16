import React from 'react'
import OffersCard from '../../Componnents/offers/OffersCard'
import OffersData from '../../DB/OffersData'
import Slider from "react-slick";
import { BiSolidOffer } from "react-icons/bi";
import { BsFillCaretLeftFill , BsFillCaretRightFill } from "react-icons/bs"


const Offers = () => {

  function SampleNextArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className="rightArrow"
        onClick={onClick}
      >
        <BsFillCaretRightFill/>
      </div>
    );
  }
  
  function SamplePrevArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className="leftArrow"
        onClick={onClick}
      >
        <BsFillCaretLeftFill />
      </div>
    );
  }

  var settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 2,
    initialSlide: 0,
    variableWidth: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1040,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      },
    ]
  };
  return (
    <div className='container offers'>
      <div className='heading-left offerTitle'>
        <BiSolidOffer />
        <h2>Shoes OFFERS :</h2>
      </div>
      <Slider {...settings}>
            
        {OffersData.shoesItems.map((item,index)=> {
          return(
            <OffersCard product={item} key={index}/>
          )
        })}
      </Slider>


      <div className='heading-left offerTitle'>
        <BiSolidOffer />
        <h2>Electronics OFFERS :</h2>
      </div>
      <Slider {...settings}>
            
        {OffersData.electronicsItems.map((item,index)=> {
          return(
            <OffersCard product={item} key={index}/>
          )
        })}
      </Slider>

      <div className='heading-left offerTitle'>
        <BiSolidOffer />
        <h2>Beauty OFFERS :</h2>
      </div>
      <Slider {...settings}>
            
        {OffersData. beautyItems.map((item,index)=> {
          return(
            <OffersCard product={item} key={index}/>
          )
        })}
      </Slider>
    </div>
  )
}

export default Offers
