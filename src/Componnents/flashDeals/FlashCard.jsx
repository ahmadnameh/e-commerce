import {React,useState} from 'react'
import { CiHeart } from "react-icons/ci";
import { MdOutlineStar } from "react-icons/md";
import { FaPlus } from "react-icons/fa";
import { LiaLongArrowAltLeftSolid , LiaLongArrowAltRightSolid } from "react-icons/lia";
import Slider from "react-slick";


const NextArrow = (props) => {
  const {onClick} = props;
  return (
    <div className='control-btn' onClick={onClick}>
      <button className='next'>
        <LiaLongArrowAltRightSolid />
      </button>
    </div>
  )
}
const PrevArrow = (props) => {
  const {onClick} = props;
  return (
    <div className='control-btn' onClick={onClick}>
      <button className='prev'>
        <LiaLongArrowAltLeftSolid />
      </button>
    </div>
  )
}
const FlashCard = ({ productItems, addToCart }) => {

  const [count,setCount] = useState(0);
  const increment = () => {
    setCount(count+1);
  }

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 1100,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 750,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <>
    <Slider {...settings}>
      {productItems.map((productItems,index) => {
        return(
          <div className='box' key={index}>
          <div className='product mtop'>
            <div className='img'>
              <span className='discount'>{productItems.discount}% Off</span>
              <img src={productItems.cover} alt='' />
              <div className='product-like'>
                <label>0</label><br />
                <CiHeart onClick={increment}/>
              </div>
              <div className='product-details'>
                <h3>{productItems.name}</h3>
                <div className='rate'>
                  <MdOutlineStar />
                  <MdOutlineStar />
                  <MdOutlineStar />
                  <MdOutlineStar />
                  <MdOutlineStar />
                </div>
                <div className='price'>
                  <h4>{productItems.price}.00</h4>
                  <button onClick={() => addToCart(productItems)}>
                    <FaPlus />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        )
      })}
    </Slider>
    </>
  )
}

export default FlashCard
