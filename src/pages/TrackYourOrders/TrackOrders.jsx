import React from 'react'
import { FaLuggageCart , FaShoppingBasket } from "react-icons/fa";
import { GrCompliance } from "react-icons/gr";
import MyOrderStateData from '../../DB/myOrdersStateData';
import "./trackOrderStyle.css"

const TrackOrders = () => {
  return (
    <section className='cart-items'>
        <div className='container d_flex'>
          <div className='cart-details orderStateItem'>
            {MyOrderStateData.length === 0 && <h1 className='no-items product'>No Items are add in Cart</h1>}
            
            {MyOrderStateData.map((item, index) => {
              const productQty = item.price * item.qty
              return (
                <div className='cart-list product d_flex' key={index}>
                  <div className='img'>
                    <img src={item.cover} alt='' />
                  </div>
                  <div>
                    <h3>{item.name}</h3>
                    <h4>
                      {item.price}.00 * {item.qty}
                      <span>${productQty}.00</span>
                    </h4>
                  </div>
                  <div className='c_flex orderState'>

                    <div 
                      className={item.state ==="orderPlaced" || item.state ==="inTransit" || item.state ==="completed" ? 'stateOn' :''}
                    >
                      <div><FaShoppingBasket /></div>
                      Order Placed
                    </div>

                    <div 
                      className={item.state ==="inTransit" || item.state ==="completed" ? 'stateOn' :''}
                    >
                      <div><FaLuggageCart /></div>
                      in Transit
                    </div>

                    <div className={item.state ==="completed" ? 'stateOn' :''}>
                      <div><GrCompliance /></div>
                      Completed
                    </div>
                  </div>

                </div>
              )
            })}
          </div>
        </div>
    </section>
  )
}

export default TrackOrders
