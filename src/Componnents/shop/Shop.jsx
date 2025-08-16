import { React , useContext } from 'react'
import Catg from './Catg'
import ShopCard from './ShopCard';
import { FaCaretRight } from "react-icons/fa";
import "./shopStyle.css";
import { CartContext } from '../../App';

const Shop = ({ shopItems }) => {

  const {cartItem ,addToCart , decreaseQty} = useContext(CartContext)

  return (
    <>
      <section className='shop background'>
        <div className='container d_flex'>
          <Catg />

          <div className='contentWidth'>
            <div className='heading d_flex'>
              <div className='heading-left row f_flex'>
                <h2>Mobile Phones</h2>
              </div>
              <div className='heading-right viewAll'>
                <span>View all</span>
                <FaCaretRight />
              </div>
            </div>

            <div className="prduct-content">
              <ShopCard shopItems={shopItems} addToCart={addToCart}/>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Shop
