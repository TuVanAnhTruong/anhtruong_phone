import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchHeader = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    navigate(`/search?keyword=${encodeURIComponent(query.trim())}`);
  };

  return (
    <form onSubmit={handleSearch} className="position-relative">
      <input
        type="text"
        className="form-control rounded-pill ps-5"
        placeholder="Tìm sản phẩm..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          height: "42px",
          border: "1px solid #ddd",
        }}
      />

      <i
        className="fa fa-search position-absolute"
        style={{
          left: "18px",
          top: "50%",
          transform: "translateY(-50%)",
          color: "#888",
        }}
      ></i>
    </form>
  );
};

export default SearchHeader;
