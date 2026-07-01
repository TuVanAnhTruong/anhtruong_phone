import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../../assets/css/product.css";
import CartManager from "../../utils/CartManager";
import { useNavigate, useParams } from "react-router-dom";
const Recommended = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  // ✅ State cho phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/public/products")
      .then((response) => {
        const data = response.data.content;
        setItems(data);

        const uniqueCategories = [
          "Tất cả",
          ...new Set(data.map((item) => item.category?.categoryName || "Khác")),
        ];
        setCategories(uniqueCategories);
        setFilteredItems(data);
      })
      .catch((error) => {
        console.error("Lỗi khi gọi API:", error);
      });
  }, []);

  // ✅ Khi chọn danh mục
  const handleFilterChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1); // reset về trang đầu
    if (category === "Tất cả") {
      setFilteredItems(items);
    } else {
      setFilteredItems(
        items.filter(
          (item) =>
            item.category?.categoryName?.toLowerCase() ===
            category.toLowerCase(),
        ),
      );
    }
  };

  // ✅ Thêm vào giỏ hàng (dùng localStorage qua CartManager)
  const handleAddToCart = (product) => {
    const token = localStorage.getItem("token");

    if (!token) {
      if (
        window.confirm(
          "⚠️ Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng. Đăng nhập ngay?",
        )
      ) {
        navigate("/page-user-login");
      }
      return;
    }

    CartManager.addToCart(product);
    alert("✅ Đã thêm sản phẩm vào giỏ hàng!");
  };

  // ✅ Tính toán dữ liệu hiển thị
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedItems = filteredItems.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <section className="product-page py-5">
      <div className="container">
        {/* Header */}
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end mb-5">
          <div>
            <h1 className="display-5 fw-bold mb-2">Tất cả sản phẩm</h1>

            <p className="text-muted mb-0">
              Khám phá những sản phẩm công nghệ mới nhất.
            </p>
          </div>

          <div className="mt-3 mt-lg-0">
            <label className="me-2 text-muted">Danh mục:</label>

            <select
              className="form-select"
              value={selectedCategory}
              onChange={(e) => handleFilterChange(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="row">
          {/* Sidebar */}
          <div className="col-lg-3 mb-4">
            <div className="filter-sidebar">
              <h5 className="fw-bold mb-4">Bộ lọc</h5>

              <div className="mb-4">
                <h6 className="fw-semibold mb-3">Danh mục</h6>

                {categories.map((cat) => (
                  <div className="form-check mb-2" key={cat}>
                    <input
                      className="form-check-input"
                      type="radio"
                      checked={selectedCategory === cat}
                      onChange={() => handleFilterChange(cat)}
                    />

                    <label className="form-check-label">{cat}</label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="col-lg-9">
            <div className="row g-4">
              {displayedItems.length === 0 ? (
                <p className="text-center">Không có sản phẩm nào.</p>
              ) : (
                displayedItems.map((item) => (
                  <div key={item.productId} className="col-xl-4 col-md-6">
                    <div className="product-card h-100">
                      <Link
                        to={`/details/${item.productId}`}
                        className="text-decoration-none"
                      >
                        <div className="product-image">
                          {item.discount > 0 && (
                            <span className="discount-badge">
                              -{item.discount}%
                            </span>
                          )}

                          <img
                            src={`http://localhost:8080/api/public/products/image/${item.image}`}
                            alt={item.productName}
                          />
                        </div>
                      </Link>

                      <div className="product-content">
                        <div className="d-flex justify-content-between mb-2">
                          <span className="product-brand">
                            {item.category?.categoryName}
                          </span>

                          <span className="rating">⭐ 4.9</span>
                        </div>

                        <Link
                          to={`/details/${item.productId}`}
                          className="text-decoration-none"
                        >
                          <h5 className="product-title">{item.productName}</h5>
                        </Link>

                        <div className="d-flex justify-content-between align-items-center mt-3">
                          <div>
                            {item.price !== item.specialPrice && (
                              <div className="old-price">
                                {item.price?.toLocaleString()}₫
                              </div>
                            )}

                            <div className="new-price">
                              {item.specialPrice?.toLocaleString()}₫
                            </div>
                          </div>

                          <button
                            className="cart-btn"
                            onClick={() => handleAddToCart(item)}
                          >
                            <i className="fa fa-shopping-cart"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center mt-5">
                <ul className="pagination">
                  <li
                    className={`page-item ${
                      currentPage === 1 ? "disabled" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(currentPage - 1)}
                    >
                      ‹
                    </button>
                  </li>

                  {[...Array(totalPages)].map((_, index) => (
                    <li
                      key={index}
                      className={`page-item ${
                        currentPage === index + 1 ? "active" : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(index + 1)}
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}

                  <li
                    className={`page-item ${
                      currentPage === totalPages ? "disabled" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(currentPage + 1)}
                    >
                      ›
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Recommended;
