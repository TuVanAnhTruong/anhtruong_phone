import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ thêm dòng này
import slide1 from "../../assets/images/banners/slide1.jpg";
import slide2 from "../../assets/images/banners/slide2.jpg";
import slide3 from "../../assets/images/banners/slide3.jpg";
import item1 from "../../assets/images/items/1.jpg";
import item2 from "../../assets/images/items/2.jpg";
import item6 from "../../assets/images/items/6.jpg";

const PopularCategory = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate(); // ✅ thêm

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/public/categories")
      .then((response) => {
        setCategories(response.data.content); // field "content"
      })
      .catch((error) => {
        console.error("Lỗi khi tải categories:", error);
      });
  }, []);

  return (
    <section className="section-main padding-y">
      <main className="card">
        <div className="card-body">
          <div className="row">
            {/* Sidebar danh mục */}
            {/* <aside className="col-lg col-md-3 flex-lg-grow-0">
              <nav className="nav-home-aside">
                <h6 className="title-category">
                  DANH MỤC <i className="d-md-none icon fa fa-chevron-down"></i>
                </h6>
                <ul className="menu-category">
                  {categories.length > 0 ? (
                    categories.map((cat) => (
                      <li key={cat.categoryId}>
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/products?category=${cat.categoryId}`); // ✅ lọc theo category
                          }}
                        >
                          {cat.categoryName}
                        </a>
                      </li>
                    ))
                  ) : (
                    <li>Đang tải danh mục...</li>
                  )}
                </ul>
              </nav>
            </aside> */}

            {/* Slider */}
            <div className="col-md-9 col-xl-7 col-lg-7">
              <div
                id="carousel1_indicator"
                className="slider-home-banner carousel slide"
                data-ride="carousel"
              >
                <ol className="carousel-indicators">
                  <li
                    data-target="#carousel1_indicator"
                    data-slide-to="0"
                    className="active"
                  ></li>
                  <li data-target="#carousel1_indicator" data-slide-to="1"></li>
                  <li data-target="#carousel1_indicator" data-slide-to="2"></li>
                </ol>
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <img
                      src={slide1}
                      alt="First slide"
                      className="d-block w-100"
                    />
                  </div>
                  <div className="carousel-item">
                    <img
                      src={slide2}
                      alt="Second slide"
                      className="d-block w-100"
                    />
                  </div>
                  <div className="carousel-item">
                    <img
                      src={slide3}
                      alt="Third slide"
                      className="d-block w-100"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Cột phải: Popular category */}
            <div className="col-md d-none d-lg-block flex-grow-1">
              <aside className="special-home-right">
                <h6 className="bg-blue text-center text-white mb-0 p-2">
                  Popular category
                </h6>
                <div className="card-banner border-bottom position-relative">
                  <img
                    src={item1}
                    height="80"
                    className="img-bg"
                    alt="Men clothing"
                  />
                  <div
                    className="py-3 position-absolute"
                    style={{ width: "80%" }}
                  >
                    <h6 className="card-title">Men clothing</h6>
                    <a href="#" className="btn btn-secondary btn-sm">
                      Source now
                    </a>
                  </div>
                </div>
                <div className="card-banner border-bottom position-relative">
                  <img
                    src={item2}
                    height="80"
                    className="img-bg"
                    alt="Winter clothing"
                  />
                  <div
                    className="py-3 position-absolute"
                    style={{ width: "80%" }}
                  >
                    <h6 className="card-title">Winter clothing</h6>
                    <a href="#" className="btn btn-secondary btn-sm">
                      Source now
                    </a>
                  </div>
                </div>
                <div className="card-banner border-bottom position-relative">
                  <img
                    src={item6}
                    height="80"
                    className="img-bg"
                    alt="Home inventory"
                  />
                  <div
                    className="py-3 position-absolute"
                    style={{ width: "80%" }}
                  >
                    <h6 className="card-title">Home inventory</h6>
                    <a href="#" className="btn btn-secondary btn-sm">
                      Source now
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>
    </section>
  );
};

export default PopularCategory;
