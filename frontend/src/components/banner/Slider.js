import React from "react";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../assets/css/slider.css";
import { Link } from "react-router-dom";
//import Slider from "./Slider";
const Slider = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center min-vh-100">
          {/* Nội dung bên trái */}
          <div className="col-lg-6">
            <span className="hero-badge">Latest Arrival</span>

            <h1 className="hero-title">
              Precision in <br />
              Every Pixel.
            </h1>

            <p className="hero-description">
              The all-new flagship is here. Experience unprecedented performance
              and the most advanced camera system ever.
            </p>

            <div className="d-flex gap-3 flex-wrap">
              <Link to="/products" className="btn btn-primary hero-btn">
                Shop Now
              </Link>

              {/* <button className="btn btn-outline-dark hero-btn">
                Learn More
              </button> */}
            </div>
          </div>

          {/* Hình bên phải */}
          <div className="col-lg-6 d-none d-lg-flex justify-content-center">
            <img
              src={require("../../assets/images/banners/unnamed.png")}
              alt="Hero Product"
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Slider;

// const Slider = () => (
//   <div
//     id="carousel1_indicator"
//     class="slider-home-banner carousel slide"
//     data-ride="carousel"
//   >
//     <ol class="carousel-indicators">
//       <li
//         data-target="#carousel1_indicator"
//         data-slide-to="0"
//         class="active"
//       ></li>
//       <li data-target="#carousel1_indicator" data-slide-to="1"></li>
//     </ol>
//     <div class="carousel-inner">
//       <div class="carousel-item active">
//         <img
//           src={require("../../assets/images/banners/slide-lg-1.jpg")}
//           alt="First slide"
//         />
//       </div>
//       <div class="carousel-item">
//         <img
//           src={require("../../assets/images/banners/slide-lg-2.jpg")}
//           alt="Second slide"
//         />
//       </div>
//     </div>
//     <a
//       class="carousel-control-prev"
//       href="#carousel1_indicator"
//       role="button"
//       data-slide="prev"
//     >
//       <span class="carousel-control-prev-icon" aria-hidden="true"></span>
//       <span class="sr-only">Previous</span>
//     </a>
//     <a
//       class="carousel-control-next"
//       href="#carousel1_indicator"
//       role="button"
//       data-slide="next"
//     >
//       <span class="carousel-control-next-icon" aria-hidden="true"></span>
//       <span class="sr-only">Next</span>
//     </a>
//   </div>
// );
// export default Slider;
