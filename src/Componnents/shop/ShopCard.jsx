import { React } from 'react'
import { CiHeart } from "react-icons/ci";
import { MdOutlineStar } from "react-icons/md";
import { FaPlus } from "react-icons/fa";
const ShopCard = ({ shopItems, addToCart}) => {

  return (
    <>
      {shopItems.map((shopItems,index) => {
        return (
          <div className='box' key={index}>
          <div className='product mtop'>
            <div className='img'>
              <span className='discount'>{shopItems.discount}% Off</span>
              <img src={shopItems.cover} alt='' />
              <div className='product-like'>
                <label>0</label><br />
                <CiHeart/>
              </div>
              <div className='product-details'>
                <h3>{shopItems.name}</h3>
                <div className='rate'>
                  <MdOutlineStar />
                  <MdOutlineStar />
                  <MdOutlineStar />
                  <MdOutlineStar />
                  <MdOutlineStar />
                </div>
                <div className='price'>
                  <h4>{shopItems.price}.00</h4>
                  <button onClick={() => addToCart(shopItems)}>
                    <FaPlus />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        )
      })}
    </>
  )
}

export default ShopCard
