import { React, useState , useEffect} from "react";
import { FaPhone } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa";
import { MdLightMode , MdDarkMode } from "react-icons/md";
import "./Header.css";

const Head = () => {

  const[darkMode, setDarkMode] = useState(localStorage.getItem("darkMode") === "true");
  darkMode ? document.body.classList.add('dark-mode') : document.body.classList.remove('dark-mode') ;
  
  const changeMode = () => {
    const mode = !darkMode;
    localStorage.setItem('darkMode',mode);
    setDarkMode(mode);
  }


  return(
    <section className="head">
      <div className="container d_flex">
        <div className="left">
          <FaPhone />
          <label>+888 222 333 11</label>
          <FaEnvelope />
          <label>Bonik@gmail.com</label>
        </div>
        <div className="right RText">
          <label className="changeModeIcon">
            {darkMode ?  
              <MdLightMode size ={15} onClick={changeMode} /> :
              <MdDarkMode onClick={changeMode} />
            }
          </label>
          <label>Need Helps</label>
          <span></span>
          <label>EN</label>
        </div>
      </div>
    </section>
  )
}

export default Head;