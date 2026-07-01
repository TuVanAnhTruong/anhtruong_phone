import Blog from "../components/blog/Blog";
//import Recommended from "../components/banner/Recommended";
import Slider from "../components/banner/Slider";
import Category from "../components/category/Category";
import Dailydeals from "../components/products/Dailydeals";
import Testimonial from "../components/testimonial/Testimonial";
import Banner from "../components/banner/Banner";
import Outstanding from "../components/products/Outstanding";
import ProductNew from "../components/products/Product-New";
import DealProduct from "../components/products/DealProduct";
import { Component } from "react";
function Home(props) {
  return (
    <>
      <Slider />
      <DealProduct />
      <Outstanding />
      <ProductNew />
      {/* <Recommended /> */}
      <Category />
      <Dailydeals />
      <Testimonial />
      <Blog />
      <Banner />
    </>
  );
}
export default Home;
