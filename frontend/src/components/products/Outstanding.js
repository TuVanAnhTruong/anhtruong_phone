import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Outstanding = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Gọi API lấy sản phẩm nổi bật
    axios
      .get("http://localhost:8080/api/public/products/top")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("Lỗi khi lấy sản phẩm nổi bật:", err);
      });
  }, []);

  return (
    <section className="padding-bottom">
      <header className="section-heading heading-line">
        <h4 className="title-section text-uppercase">Sản phẩm nổi bật</h4>
      </header>

      <div className="card card-home-category">
        <div className="row no-gutters">
          <div className="col-md-3">
            <div className="home-category-banner bg-light-while">
              <h5 className="title">Sản phẩm được xem nhiều nhất</h5>
              <p>
                Những sản phẩm hot nhất hiện nay, được nhiều người quan tâm.
              </p>
              <img
                src={require("../../assets/images/items/Screenshot 2025-11-09 221022.png")}
                className="img-bg"
                alt="banner"
              />
            </div>
          </div>

          <div className="col-md-9">
            <ul className="row no-gutters bordered-cols">
              {products.map((product) => (
                <li className="col-6 col-lg-3 col-md-4" key={product.productId}>
                  <Link
                    to={`/details/${product.productId}`}
                    className="item text-decoration-none"
                  >
                    <div className="card-body">
                      <h6 className="title">{product.productName}</h6>
                      <img
                        className="img-sm float-right"
                        src={`http://localhost:8080/api/public/products/image/${product.image}`}
                        alt={product.productName}
                      />
                      <p className="text-muted">
                        Lượt xem: {product.views ?? 0}
                      </p>
                      <p className="text-danger fw-bold">
                        {product.specialPrice
                          ? product.specialPrice.toLocaleString() + " ₫"
                          : product.price.toLocaleString() + " ₫"}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Outstanding;
