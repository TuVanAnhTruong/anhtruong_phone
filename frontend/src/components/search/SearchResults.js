import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";

const SearchResults = () => {
  const [products, setProducts] = useState([]);
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const keyword = params.get("keyword");

  useEffect(() => {
    if (!keyword) return;
    axios
      .get(`http://localhost:8080/api/public/products/keyword/${keyword}`)
      .then((res) => setProducts(res.data.content))
      .catch((err) => console.error(err));
  }, [keyword]);

  return (
    <div className="container mt-4">
      <h4 className="mb-3">
        Kết quả tìm kiếm cho: <strong>{keyword}</strong>
      </h4>
      <div className="row">
        {products.length === 0 ? (
          <p>Không tìm thấy sản phẩm nào.</p>
        ) : (
          products.map((p) => (
            <div key={p.productId} className="col-md-3 mb-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={`http://localhost:8080/api/public/products/image/${p.image}`}
                  alt={p.productName}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "contain" }}
                />
                <div className="card-body text-center">
                  <h6 className="card-title">{p.productName}</h6>
                  <p className="text-danger fw-bold">
                    {p.specialPrice?.toLocaleString()} ₫
                  </p>
                  <Link
                    to={`/details/${p.productId}`}
                    className="btn btn-outline-primary btn-sm"
                  >
                    Xem chi tiết
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SearchResults;
