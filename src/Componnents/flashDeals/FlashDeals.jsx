import { React , useContext } from 'react'
import { FaBolt } from "react-icons/fa6";
import FlashCard from './FlashCard';
import { CartContext } from '../../App';

const FlashDeals = ({ productItems }) => {

  const {cartItem ,addToCart ,decreaseQty} = useContext(CartContext)
  return (
    <section className='flash background'>
      <div className='container'>
        <div className='heading f_flex'>
          <FaBolt />
          <h1>Flash Deals</h1>
        </div>
        <FlashCard productItems={productItems} addToCart={addToCart}/>
      </div>
    </section>
  )
}

export default FlashDeals
