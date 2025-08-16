import { React , useContext }from 'react'
import MainContent from '../../Componnents/mainContent/MainContent';
import FlashDeals from '../../Componnents/flashDeals/FlashDeals';
import TopCategories from '../../Componnents/top/TopCategories';
import NewArrivals from '../../Componnents/newarrivals/NewArrivals';
import Discount from '../../Componnents/discount/Discount';
import Shop from '../../Componnents/shop/Shop';
import Annu from '../../Componnents/annocuments/Annu';
import Wrapper from '../../Componnents/wrapper/Wrapper';
import flashDealsData from '../../DB/flashDealsData';
import ShopData from '../../DB/ShopData';


const Home = () => {

  return (
    <>
      <MainContent />
      <FlashDeals productItems={flashDealsData}/>
      <TopCategories />
      <NewArrivals />
      <Discount />
      <Shop shopItems={ShopData}/>
      <Annu />
      <Wrapper/>
    </>
  )
}

export default Home
