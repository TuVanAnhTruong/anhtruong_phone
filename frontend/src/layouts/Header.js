import React, { Component } from "react";
// import { Link } from 'react-router-dom'
// import { IonIcon } from '@ionic/react'
// import { logoFacebook,logoInstagram, } from 'ionicons/icons'
import { Link } from "react-router-dom";
import "../assets/css/header.css";
import HeaderButton from "../components/auth/Buttonlogin";
import CartCount from "../components/cart/CartCount";
import SearchHeader from "../components/search/SearchHeader";
class Header extends Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <header>
        <nav
          className="fixed-top bg-white shadow-sm"
          style={{
            backdropFilter: "blur(10px)",
            height: "70px",
            zIndex: 999,
          }}
        >
          <div className="container h-100">
            <div className="d-flex align-items-center justify-content-between h-100">
              {/* Logo */}
              <Link
                to="/"
                className="fw-bold text-decoration-none"
                style={{
                  fontSize: "28px",
                  letterSpacing: "2px",
                  color: "#0d6efd",
                }}
              >
                TECHVALT
              </Link>

              {/* Menu desktop */}
              <div className="d-none d-lg-flex align-items-center gap-4">
                <Link
                  to="/"
                  className="text-decoration-none fw-medium border-bottom border-2 border-primary pb-1"
                >
                  Home
                </Link>

                <Link to="/products" className="text-decoration-none text-dark">
                  Products
                </Link>

                <Link
                  to="/page-category"
                  className="text-decoration-none text-dark"
                >
                  Categories
                </Link>

                <Link
                  to="/page-content"
                  className="text-decoration-none text-dark"
                >
                  Blog
                </Link>

                <Link
                  to="/page-profile-orders"
                  className="text-decoration-none text-dark"
                >
                  Orders
                </Link>
              </div>

              {/* Search */}
              <div
                className="d-none d-md-block"
                style={{
                  width: "350px",
                }}
              >
                <SearchHeader />
              </div>

              {/* Actions */}
              <div className="d-flex align-items-center gap-3">
                {/* Login */}
                <HeaderButton />

                {/* Cart */}
                <CartCount />

                {/* Mobile menu */}
                <button
                  className="btn d-lg-none"
                  type="button"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#mobileMenu"
                >
                  <i className="fa fa-bars"></i>
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className="offcanvas offcanvas-end" tabIndex="-1" id="mobileMenu">
          <div className="offcanvas-header">
            <h5>TECHVALT</h5>

            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
            />
          </div>

          <div className="offcanvas-body">
            <SearchHeader />

            <hr />

            <ul className="nav flex-column">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/products">
                  Products
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/page-category">
                  Categories
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/page-content">
                  Blog
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/page-profile-orders">
                  Orders
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* tránh nav che nội dung */}
        <div style={{ height: "70px" }}></div>
      </header>
    );
  }
}
export default Header;
