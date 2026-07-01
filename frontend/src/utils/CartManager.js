const CartManager = {
  // Lấy toàn bộ giỏ hàng từ localStorage
  getCart() {
    try {
      const cart = localStorage.getItem("cart");
      return cart ? JSON.parse(cart) : [];
    } catch (error) {
      console.error("❌ Lỗi khi đọc giỏ hàng:", error);
      return [];
    }
  },

  // Lưu giỏ hàng vào localStorage
  saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  },

  // Thêm sản phẩm vào giỏ hàng
  addToCart(product, quantity = 1) {
    let cart = this.getCart();
    const existingItem = cart.find(
      (item) => item.productId === product.productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        productId: product.productId,
        productName: product.productName,
        image: product.image,
        price: product.specialPrice || product.price,
        quantity: quantity,
      });
    }

    this.saveCart(cart);
  },

  // Xóa sản phẩm khỏi giỏ
  removeFromCart(productId) {
    const updatedCart = this.getCart().filter(
      (item) => item.productId !== productId
    );
    this.saveCart(updatedCart);
  },

  // Xóa toàn bộ giỏ hàng
  clearCart() {
    localStorage.removeItem("cart");
  },
};

export default CartManager;
