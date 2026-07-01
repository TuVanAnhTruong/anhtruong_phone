// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Cart = () => {
//   const [cart, setCart] = useState(null);
//   const emailId = "anhtruong06@gmail.com"; // tạm thời hardcode
//   const cartId = 2;

//   useEffect(() => {
//     axios
//       .get(`http://localhost:8080/api/public/users/${emailId}/carts/${cartId}`)
//       .then((res) => setCart(res.data))
//       .catch((err) => {
//         console.error("Lỗi khi lấy giỏ hàng:", err);
//         setCart({ products: [], totalPrice: 0 }); // fallback rỗng
//       });
//   }, []);

//   if (!cart)
//     return <div className="text-center py-5">Đang tải giỏ hàng...</div>;

//   return (
//     <section className="section-content padding-y">
//       <div className="container">
//         <h3 className="mb-4">Giỏ hàng của bạn</h3>

//         <table className="table table-borderless table-shopping-cart">
//           <thead className="text-muted">
//             <tr className="small text-uppercase">
//               <th scope="col">Sản phẩm</th>
//               <th scope="col">Hình ảnh</th>
//               <th scope="col" width="120">
//                 Số lượng
//               </th>
//               <th scope="col" width="120">
//                 Giá
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {cart.products?.map((product, index) => (
//               <tr key={index}>
//                 <td>{product.productName}</td>
//                 <td>{product.image}</td>
//                 <td>{product.quantity ?? 1}</td>
//                 <td>{product.specialPrice?.toLocaleString()}₫</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         <div className="text-right mt-3">
//           <strong>Tổng cộng: {cart.totalPrice?.toLocaleString()}₫</strong>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Cart;
import React, { useEffect, useState } from "react";
import CartManager from "../../utils/CartManager";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    setCart(CartManager.getCart());
  }, []);

  const handleRemove = (productId) => {
    CartManager.removeFromCart(productId);
    setCart(CartManager.getCart());
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0)
    return <div className="text-center py-5">Giỏ hàng trống.</div>;

  return (
    <section className="section-content padding-y">
      <div className="container">
        <div className="row">
          <main className="col-md-9">
            <div className="card">
              <table className="table table-borderless table-shopping-cart">
                <thead className="text-muted">
                  <tr className="small text-uppercase">
                    <th scope="col">Sản phẩm</th>
                    <th scope="col" width="120">
                      Số lượng
                    </th>
                    <th scope="col" width="120">
                      Giá
                    </th>
                    <th scope="col" className="text-right" width="200"></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <figure className="itemside">
                          <div className="aside">
                            <img
                              src={`http://localhost:8080/api/public/products/image/${item.image}`}
                              className="img-sm"
                              alt={item.productName}
                            />
                          </div>
                          <figcaption className="info">
                            <span className="title text-dark">
                              {item.productName}
                            </span>
                          </figcaption>
                        </figure>
                      </td>
                      <td>{item.quantity}</td>
                      <td>
                        <div className="price-wrap">
                          <var className="price">
                            {(item.price * item.quantity).toLocaleString()} ₫
                          </var>
                        </div>
                      </td>
                      <td className="text-right">
                        <button
                          className="btn btn-light"
                          onClick={() => handleRemove(item.productId)}
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="card-body border-top">
                <button
                  className="btn btn-primary float-md-right"
                  onClick={() => navigate("/page-checkout")}
                >
                  Thanh toán <i className="fa fa-chevron-right"></i>
                </button>
                <a href="/" className="btn btn-light">
                  <i className="fa fa-chevron-left"></i> Tiếp tục mua
                </a>
              </div>
            </div>
          </main>

          <aside className="col-md-3">
            <div className="card">
              <div className="card-body">
                <dl className="dlist-align">
                  <dt>Tổng cộng:</dt>
                  <dd className="text-right h5">
                    <strong>{totalPrice.toLocaleString()} ₫</strong>
                  </dd>
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Cart;
