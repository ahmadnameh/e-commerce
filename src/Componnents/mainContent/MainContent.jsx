import React from "react";
import SliderMainContent from "./SliderMainContent";
import img from "../../assets/Uwtitled-removebg-preview.png"
import { GiShirtButton } from "react-icons/gi";


const MainContent = () => {

  return (
    <>
      <section className="home">
        <div className="container">
          <div className="special">
            <p>
              Exclusive daily offers <br/>
              Trending Now – Upgrade Your Wardrobe!!<br/>
              Rated 5/5 by Thousands of Happy Customers
            </p>
            <img src={img} alt="pic"/>
            <img src={img} alt="pic"/>
            <GiShirtButton />
          </div>
          <SliderMainContent />
        </div>
      </section>
    </>
  )
}

export default MainContent;