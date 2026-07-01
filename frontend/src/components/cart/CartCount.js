import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
const CartCount = () => {
  const { cartCount } = useContext(CartContext);

  return (
    <div className="col-auto d-none d-md-block">
      <a
        href="/page-shopping-cart"
        className="btn btn-light position-relative"
        style={{ border: "1px solid #ddd" }}
      >
        <i className="fa fa-shopping-cart"></i> Giỏ hàng
        {cartCount > 0 && (
          <span
            className="badge badge-danger position-absolute"
            style={{
              top: "0px",
              right: "-5px",
              fontSize: "10px",
              borderRadius: "50%",
            }}
          >
            {cartCount}
          </span>
        )}
      </a>
    </div>
  );
};

export default CartCount;
