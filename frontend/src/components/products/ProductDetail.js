import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import CartManager from "./../../utils/CartManager";
import { useNavigate } from "react-router-dom";
const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1); // ✅ thêm state số lượng
  const navigate = useNavigate();
  // Lấy chi tiết sản phẩm
  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/public/products/${productId}/view`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Lỗi khi lấy sản phẩm:", err));
  }, [productId]);

  // Lấy sản phẩm liên quan
  useEffect(() => {
    if (product?.category?.categoryId) {
      axios
        .get(
          `http://localhost:8080/api/public/categories/${product.category.categoryId}/products`
        )
        .then((res) => {
          const allProducts = Array.isArray(res.data.content)
            ? res.data.content
            : res.data;
          const related = allProducts.filter(
            (p) => p.productId !== product.productId
          );
          setRelatedProducts(related);
        })
        .catch((err) => console.error("Lỗi khi lấy sản phẩm liên quan:", err));
    }
  }, [product]);

  // ✅ Thêm vào giỏ hàng (dùng localStorage qua CartManager)
  const handleAddToCart = () => {
    if (!product) return;

    const token = localStorage.getItem("token");
    if (!token) {
      if (
        window.confirm(
          "⚠️ Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng. Đăng nhập ngay?"
        )
      ) {
        navigate("/page-user-login");
      }
      return;
    }

    CartManager.addToCart(product, quantity);
    alert("✅ Đã thêm sản phẩm vào giỏ hàng!");
  };

  if (!product) {
    return <div className="text-center py-5">Đang tải sản phẩm...</div>;
  }

  return (
    <section className="section-content bg-white padding-y">
      <div className="container">
        <div className="row">
          {/* Ảnh sản phẩm */}
          <aside className="col-md-6">
            <div className="card">
              <article className="gallery-wrap">
                <div className="img-big-wrap text-center p-3">
                  <img
                    src={`http://localhost:8080/api/public/products/image/${product.image}`}
                    alt={product.productName}
                    className="img-fluid"
                    style={{ maxHeight: "400px", objectFit: "contain" }}
                  />
                </div>
              </article>
            </div>
          </aside>

          {/* Thông tin sản phẩm */}
          <main className="col-md-6">
            <article className="product-info-aside">
              <h2 className="title mt-3">{product.productName}</h2>

              <div className="mb-3">
                <var className="price h4 text-danger">
                  {product.specialPrice?.toLocaleString()}₫
                </var>
                {product.price && (
                  <span className="text-muted ml-2">
                    <del>{product.price.toLocaleString()}₫</del>
                  </span>
                )}
              </div>

              <p>{product.description}</p>

              <dl className="row">
                <dt className="col-sm-4">Danh mục</dt>
                <dd className="col-sm-8">{product.category.categoryName}</dd>
                <dt className="col-sm-4">Số lượng còn lại</dt>
                <dd className="col-sm-8">{product.quantity}</dd>

                <dt className="col-sm-4">Giảm giá</dt>
                <dd className="col-sm-8">{product.discount}%</dd>
                <dt className="col-sm-4">Lượt xem</dt>
                <dd className="col-sm-8">{product.views}</dd>
              </dl>

              {/* ✅ Chọn số lượng và thêm vào giỏ */}
              <div className="form-row mt-4">
                <div className="form-group col-md flex-grow-0">
                  <div className="input-group mb-3 input-spinner">
                    <div className="input-group-prepend">
                      <button
                        className="btn btn-light"
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      >
                        &minus;
                      </button>
                    </div>
                    <input
                      type="text"
                      className="form-control text-center"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, Number(e.target.value) || 1))
                      }
                    />
                    <div className="input-group-append">
                      <button
                        className="btn btn-light"
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md">
                  <button
                    className="btn btn-primary mr-2"
                    onClick={() => handleAddToCart(product.productId)}
                  >
                    <i className="fas fa-shopping-cart"></i>{" "}
                    <span>Thêm vào giỏ hàng</span>
                  </button>
                  <button className="btn btn-light">
                    <i className="fas fa-bolt"></i> <span>Mua ngay</span>
                  </button>
                </div>
              </div>
            </article>
          </main>
        </div>

        {/* === Sản phẩm liên quan === */}
        <div className="mt-5">
          <h4 className="mb-4">Sản phẩm liên quan</h4>
          <div className="row">
            {relatedProducts.length === 0 ? (
              <p className="text-muted ml-3">Không có sản phẩm liên quan</p>
            ) : (
              relatedProducts.map((item) => (
                <div key={item.productId} className="col-md-3 mb-4">
                  <div className="card h-100">
                    <Link to={`/details/${item.productId}`}>
                      <img
                        src={`http://localhost:8080/api/public/products/image/${item.image}`}
                        className="card-img-top p-3"
                        alt={item.productName}
                        style={{ height: "200px", objectFit: "contain" }}
                      />
                    </Link>
                    <div className="card-body text-center">
                      <h6 className="card-title">{item.productName}</h6>
                      <div className="text-danger font-weight-bold">
                        {item.specialPrice?.toLocaleString()}₫
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
