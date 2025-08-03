import React from 'react'
import Home from './Home/Home';
import CategorySection from './Home/Category';
import NewArrivals from './Home/NewArrivals';
import TrendingProducts from './Home/TrendingProducts';
import PromoBanner from './Home/Promobaner';
import BestSellingProduct from './Home/BestSellingProduct';
import DiscountForm from './Home/DiscountForm';
import MostPopularProducts from './Home/MostPopularProducts';
import JustArrived from './Home/JustArrived';
import OurRecentBlog from './Home/OurRecentBlog';
import AppPromotion from './Home/AppPromotion';

export default function Index() {
  return (
    <div>
      <Home />
      <CategorySection />
      <NewArrivals />
      <TrendingProducts />
      <PromoBanner />
      <BestSellingProduct />
      <DiscountForm />
      <MostPopularProducts />
      <JustArrived />
      <OurRecentBlog />
      <AppPromotion />
    </div>
  )
}
