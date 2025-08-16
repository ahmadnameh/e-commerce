import React from 'react'
import { FaBorderAll , FaCaretRight} from "react-icons/fa";
import TopCategoryCard from './TopCategoryCard';
import "./topCategoriesStyle.css"

const TopCategories = () => {
  return (
    <>
      <section className='topCate background'>
        <div className='container'>
          <div className='heading d_flex'>
            <div className='heading-left row f_flex'>
              <FaBorderAll />
              <h2>Top Categories</h2>
            </div>
            <div className='heading-right viewAll'>
              <span>View all</span>
              <FaCaretRight />
            </div>
          </div>
          <TopCategoryCard />
        </div>
      </section>
    </>
  )
}

export default TopCategories
