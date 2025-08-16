import { React , useContext } from "react";
import { NavLink } from "react-router-dom";
import { IoSearch } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { CartContext } from "../../App";

const Search = () => {

  const{ cartItem , addToCart , decreaseQty } = useContext(CartContext)
  
  window.addEventListener("scroll",function(){
    const search = document.querySelector(".search");
    search.classList.toggle("active" , window.scrollY > 100)
  })

  return(
    <>
      <section className="search">
        <div className="container c_flex">
          <div className="logo">
            <img src='./images/logo.svg' alt="logo"/>
          </div>
          <div className="search-box c_flex">
            <IoSearch />
            <input type="text" placeholder="Search and hit enter ..." />
            <span>All Categories</span>
          </div>

          <div className="icon f_flex">
            <div className="icon-circle"><FaUser /></div>
            <div className="cart">
              <NavLink to="/cart">
                <div className="icon-circle"><FaCartShopping /></div>
                <span>{cartItem.length}</span>
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Search;