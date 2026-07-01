import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import Product from "../components/products/Product";
import ProductDetail from "../components/products/ProductDetail";
import AllCategory from "../components/category/AllCategory";
//import Content from "../page/home/Content";
import Cart from "../components/cart/Cart";
import Login from "../components/auth/Login";
import Register from "../components/register/Register";
import Order from "../components/order/Order";
import ProfileMain from "../components/profile/ProfileMain";
import CheckoutPage from "../components/checkout/Checkout";
import ProfileEdit from "../components/profile/ProfileEdit";
import SearchResults from "../components/search/SearchResults";
//import Product from './../components/products/Product';
const Main = () => (
  <main>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Product />} />
      <Route path="/details/:productId" element={<ProductDetail />} />
      <Route path="/page-category" element={<AllCategory />} />
      {/* <Route path="/page-content" element={<Content />} /> */}
      <Route path="/page-shopping-cart" element={<Cart />} />
      <Route path="/page-user-login" element={<Login />} />
      <Route path="/page-user-register" element={<Register />} />
      <Route path="/page-profile-orders" element={<Order />} />
      <Route path="/page-profile" element={<ProfileMain />} />
      <Route path="/page-checkout" element={<CheckoutPage />} />
      <Route path="/profile-edit" element={<ProfileEdit />} />
      <Route path="/search" element={<SearchResults />} />
    </Routes>
  </main>
);
export default Main;
