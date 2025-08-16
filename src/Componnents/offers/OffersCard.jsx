import { React , useContext } from 'react'
import { CiHeart } from "react-icons/ci";
import { MdOutlineStar , MdAttachMoney  } from "react-icons/md";
import { FaPlus } from "react-icons/fa";
import "./OffersStyle.css"
import { CartContext } from '../../App';

const OffersCard = (props) => {

  const { cardItem , addToCart , decreaseQty } = useContext(CartContext);

  return (
    <div className='product'>
      <div className='offersCard'>
      <div>
        <img src={props.product.cover} alt=''/>
        <div className='product-like'>
          <CiHeart />
        </div>
        <span className='discount'>
          {props.product.discount}% Off
        </span>
      </div>
      <div>
        <div className='d_flex'>
          <p className='brandName'>{props.product.brandName}</p>
          <p className='rate c_flex'><MdOutlineStar/>{props.product.stars}</p>
        </div>
        <h4>{props.product.name}</h4>
        <p className='offerPrice'>
          <span className='c_flex'>{props.product.price}.00 <MdAttachMoney/></span>
          <del className='c_flex'>{props.product.oldPrice}.00 <MdAttachMoney/></del> 
        </p>
        <p className='productDetails'>{props.product.details}</p>
        <button onClick={() => addToCart(props.product)}>
          <FaPlus />
        </button>
      </div>
      </div>
    </div>
  )
}

export default OffersCard
