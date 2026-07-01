import React, { createContext, useState, useEffect } from "react";
import CartManager from "../utils/CartManager";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const cart = CartManager.getCart();
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
  }, []);

  // ✅ Hàm cập nhật lại số lượng khi thêm / xóa
  const refreshCartCount = () => {
    const cart = CartManager.getCart();
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
  };

  return (
    <CartContext.Provider value={{ cartCount, refreshCartCount }}>
      {children}
    </CartContext.Provider>
  );
};
