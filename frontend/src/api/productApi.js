// src/api/productApi.js
import axios from "axios";

const API_URL = "http://localhost:8080/api/public";

export const getAllProducts = async () => {
  try {
    const res = await axios.get(`${API_URL}/products`);
    return res.data; // ProductResponse object
  } catch (err) {
    console.error("Lỗi khi gọi API:", err);
    return null;
  }
};

export const getProductById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/products/${id}`);
    return res.data;
  } catch (err) {
    console.error("Lỗi khi lấy sản phẩm:", err);
    return null;
  }
};
