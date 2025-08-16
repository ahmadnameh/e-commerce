import { React , useState , createContext } from "react";
import { BrowserRouter as Router, Route,Routes } from "react-router-dom";
import Header from "./common/header/Header";
import "./App.css";
import Home from "./pages/HomePage/Home";
import Cart from "./pages/cart/Cart";
import Footer from "./common/footer/Footer";
import Contact from "./pages/contactPage/Contact";
import Offers from "./pages/offers/Offers";
import FAQ from "./pages/FaqPage/FAQ";
import TrackOrders from "./pages/TrackYourOrders/TrackOrders";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


export const CartContext = createContext(null);

function App() {

  const [cartItem,setcartItem] = useState(
    JSON.parse(localStorage.getItem('cart')) ?  JSON.parse(localStorage.getItem('cart')) : []
    );

  const addToCart = (product) => {
    setcartItem(prevCartItems => {
      const productExists = prevCartItems.find((item) => item.id === product.id);
      let newCartItems;
      
      if(productExists) {
        newCartItems = prevCartItems.map((item) => 
          (item.id === product.id ? 
            { ...productExists, qty: productExists.qty + 1 } : item));
      } else {
        newCartItems = [...prevCartItems, { ...product, qty: 1 }];
      }
      localStorage.setItem('cart', JSON.stringify(newCartItems));
      return newCartItems;
    });
  }
  
  const decreaseQty = (product) => {
    setcartItem(prevCartItems => {
      const productExists = prevCartItems.find((item) => item.id === product.id);
      let newCartItems;
      
      if(productExists.qty === 1) {
        newCartItems = prevCartItems.filter((item) => item.id !== product.id);
      } else {
        newCartItems = prevCartItems.map((item) => 
          (item.id === product.id ? 
            {...productExists, qty: productExists.qty - 1} : item));
      }
      localStorage.setItem('cart', JSON.stringify(newCartItems));
      return newCartItems;
    });
  }

  return (
    <>
      <Router>
        <CartContext.Provider value={{ cartItem , addToCart , decreaseQty }}>
          <Header/>
          <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/offers" element={<Offers/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/faq" element={<FAQ/>}/>
          <Route path="/trackorder" element={<TrackOrders/>}/>
        </Routes> 
        </CartContext.Provider>
        <Footer />
      </Router>
    </>
  );
}

export default App;
