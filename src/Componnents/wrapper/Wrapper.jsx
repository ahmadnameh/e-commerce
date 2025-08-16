import React from 'react';
import { FaTruck , FaIdCard , FaHeadset } from "react-icons/fa";
import { FaShield } from "react-icons/fa6";
import "./wrapperStyle.css";


const Wrapper = () => {
  const data = [
    {
      cover: <FaTruck />,
      title: "Worldwide Delivery",
      decs: "We offer competitive prices on our 100 million plus product any range.",
    },
    {
      cover: <FaIdCard /> ,
      title: "Safe Payment",
      decs: "We offer competitive prices on our 100 million plus product any range.",
    },
    {
      cover: <FaShield /> ,
      title: "Shop With Confidence ",
      decs: "We offer competitive prices on our 100 million plus product any range.",
    },
    {
      cover: <FaHeadset />,
      title: "24/7 Support ",
      decs: "We offer competitive prices on our 100 million plus product any range.",
    },
  ]
  return (
    <>
      <section className='wrapper background'>
        <div className='container'>
          {
            data.map((item,index) => {
              return (
                <div className='product' key={index}>
                  <div className='img icon-circle'>
                    <i>{item.cover}</i>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.decs}</p>
                </div>
              )
            })
          }
        </div>
      </section>
    </>
  )
}

export default Wrapper
