import { React , useState } from "react";
import { NavLink } from "react-router-dom";
import { FaChevronDown , FaBorderNone , FaRegWindowClose , FaBars } from "react-icons/fa";
import Categories from "../../Componnents/mainContent/Categories";

const Navbar = () => {

  const [MobileMenu , setMobileMenu] = useState(false);
  const [categoriesListOpen,setCategoriesList] = useState(false);
  
  return(
    <>
      <header className="header">
        <div className="container d_flex">
          <div onClick={()=>setCategoriesList(!categoriesListOpen)} className="categories c_flex">
            <FaBorderNone />
            <h4>
              Categories <FaChevronDown className={categoriesListOpen ? "closedCategriesListIcon" : ""}/>
            </h4>
          </div>
          <div className="navlink">
            <ul className={MobileMenu ? "nav-links-MobileMenu" : "link f_flex capitalize"} onClick={() => setMobileMenu(false)}>
              <li>
                <NavLink to="/">home</NavLink>
              </li>
              <li>
                <NavLink to="/offers">offers</NavLink>
              </li>
              <li>
                <NavLink to="/trackorder">Track My Order</NavLink>
              </li>
              <li>
                <NavLink to="/faq">FAQ</NavLink>
              </li>
              <li>
                <NavLink to="/contact">contact</NavLink>
              </li>
            </ul>
            <button className="toggle" onClick={() => setMobileMenu(!MobileMenu)}>
              {
                MobileMenu? <div className="close home-btn"><FaRegWindowClose /></div> 
                : <div className="open"><FaBars /></div>
              }
            </button>
          </div>
        </div>
        <div 
          className={categoriesListOpen ? "openCategriesList categoriesList" : "categoriesList"}
        >
          <Categories />
        </div>
      </header>
    </>
  )
}

export default Navbar;