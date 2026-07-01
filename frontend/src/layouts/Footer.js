import React from "react";
import { Link } from "react-router-dom";
//import "../assets/css/footer.css";
import "./footer.css";
const Footer = () => {
  return (
    <footer className="techvalt-footer">
      <div className="container">
        <div className="row footer-top">
          {/* Logo + Description */}
          <div className="col-lg-4 col-md-6 mb-4">
            <h3 className="footer-logo">TECHVALT</h3>

            <p className="footer-desc">
              Providing the latest in high-performance hardware and seamless
              digital experiences since 2018.
            </p>
          </div>

          {/* Shop */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="footer-title">Shop</h5>

            <ul className="footer-links">
              <li>
                <Link to="/products">Smartphones</Link>
              </li>
              <li>
                <Link to="/products">Tablets</Link>
              </li>
              <li>
                <Link to="/products">Accessories</Link>
              </li>
              <li>
                <Link to="/products">Refurbished</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="footer-title">Support</h5>

            <ul className="footer-links">
              <li>
                <a href="/">Shipping Info</a>
              </li>
              <li>
                <a href="/">Returns</a>
              </li>
              <li>
                <a href="/">Order Status</a>
              </li>
              <li>
                <a href="/">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="footer-title">Legal</h5>

            <ul className="footer-links">
              <li>
                <a href="/">Privacy Policy</a>
              </li>
              <li>
                <a href="/">Terms of Service</a>
              </li>
              <li>
                <a href="/">Cookie Policy</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 TECHVALT Electronics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
