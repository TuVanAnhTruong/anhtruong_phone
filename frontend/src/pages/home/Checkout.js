import React, { useState } from "react";

export default function CheckoutPage() {
  const [cartItems] = useState([
    { id: 1, name: "Tai nghe Bluetooth", qty: 1, price: 2500000 },
    { id: 2, name: "Smart Watch Samsung", qty: 1, price: 3200000 },
  ]);

  const [billing, setBilling] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    note: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const subtotal = cartItems.reduce((s, it) => s + it.price * it.qty, 0);
  const shipping = subtotal > 5000000 ? 0 : 50000;
  const total = subtotal + shipping;

  const handleChange = (key, value) => {
    setBilling((prev) => ({ ...prev, [key]: value }));
  };

  const validate = () => {
    return (
      billing.fullName && billing.email && billing.phone && billing.address
    );
  };

  const createOrderOnServer = async () => {
    const payload = {
      items: cartItems,
      billing,
      amount: total,
    };
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Không thể tạo đơn hàng");
    return await res.json();
  };

  const handleCheckout = async () => {
    if (!validate()) {
      setMessage({ type: "danger", text: "Vui lòng nhập đầy đủ thông tin!" });
      return;
    }
    setLoading(true);
    setMessage(null);

    try {
      const order = await createOrderOnServer();

      if (paymentMethod === "cod") {
        window.location.href = `/checkout/success?orderId=${order.orderId}`;
        return;
      }

      let url = "";
      if (paymentMethod === "paypal") {
        const res = await fetch("/api/pay/paypal/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: order.orderId, amount: total }),
        });
        const data = await res.json();
        url = data.approvalUrl;
      } else if (paymentMethod === "momo") {
        const res = await fetch("/api/pay/momo/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: order.orderId, amount: total }),
        });
        const data = await res.json();
        url = data.payUrl;
      } else if (paymentMethod === "vnpay") {
        const res = await fetch("/api/pay/vnpay/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: order.orderId, amount: total }),
        });
        const data = await res.json();
        url = data.payUrl;
      }

      if (url) {
        window.location.href = url;
      } else {
        throw new Error("Không nhận được link thanh toán");
      }
    } catch (err) {
      setMessage({ type: "danger", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-content padding-y bg-light">
      <div className="container">
        <div className="row">
          {/* LEFT: Billing Form */}
          <main className="col-md-8">
            <div className="card mb-4">
              <div className="card-body">
                <h4 className="mb-4">Thông tin thanh toán</h4>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label>Họ và tên</label>
                    <input
                      type="text"
                      className="form-control"
                      value={billing.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={billing.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Số điện thoại</label>
                    <input
                      type="text"
                      className="form-control"
                      value={billing.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Thành phố</label>
                    <input
                      type="text"
                      className="form-control"
                      value={billing.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                    />
                  </div>
                  <div className="col-12 mb-3">
                    <label>Địa chỉ giao hàng</label>
                    <input
                      type="text"
                      className="form-control"
                      value={billing.address}
                      onChange={(e) => handleChange("address", e.target.value)}
                    />
                  </div>
                  <div className="col-12 mb-3">
                    <label>Ghi chú</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={billing.note}
                      onChange={(e) => handleChange("note", e.target.value)}
                    ></textarea>
                  </div>
                </div>

                <hr className="my-4" />

                <h5 className="mb-3">Phương thức thanh toán</h5>

                <div className="d-flex flex-wrap gap-2">
                  {[
                    { id: "cod", label: "Thanh toán khi nhận hàng (COD)" },
                    { id: "paypal", label: "PayPal" },
                    { id: "momo", label: "MoMo" },
                    { id: "vnpay", label: "VNPay" },
                  ].map((method) => (
                    <div
                      key={method.id}
                      className={`p-2 border rounded flex-grow-1 ${
                        paymentMethod === method.id
                          ? "border-primary"
                          : "border-secondary"
                      }`}
                      onClick={() => setPaymentMethod(method.id)}
                      style={{ cursor: "pointer" }}
                    >
                      <input
                        type="radio"
                        name="payment"
                        className="form-check-input me-2"
                        checked={paymentMethod === method.id}
                        readOnly
                      />
                      {method.label}
                    </div>
                  ))}
                </div>

                <div className="mt-4">
                  <button
                    className="btn btn-primary me-2"
                    onClick={handleCheckout}
                    disabled={loading}
                  >
                    {loading
                      ? "Đang xử lý..."
                      : `Thanh toán ${total.toLocaleString()}₫`}
                  </button>

                  <button
                    className="btn btn-outline-secondary"
                    onClick={() =>
                      setBilling({
                        fullName: "",
                        email: "",
                        phone: "",
                        address: "",
                        city: "",
                        note: "",
                      })
                    }
                  >
                    Xóa
                  </button>
                </div>

                {message && (
                  <div className={`alert alert-${message.type} mt-4`}>
                    {message.text}
                  </div>
                )}
              </div>
            </div>
          </main>

          {/* RIGHT: Order Summary */}
          <aside className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Đơn hàng của bạn</h5>
                <ul className="list-group mb-3">
                  {cartItems.map((item) => (
                    <li
                      key={item.id}
                      className="list-group-item d-flex justify-content-between lh-sm"
                    >
                      <div>
                        <h6 className="my-0">{item.name}</h6>
                        <small className="text-muted">
                          Số lượng: {item.qty}
                        </small>
                      </div>
                      <span className="text-muted">
                        {(item.price * item.qty).toLocaleString()}₫
                      </span>
                    </li>
                  ))}

                  <li className="list-group-item d-flex justify-content-between">
                    <span>Tạm tính</span>
                    <strong>{subtotal.toLocaleString()}₫</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between">
                    <span>Phí vận chuyển</span>
                    <strong>{shipping.toLocaleString()}₫</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between">
                    <span>Tổng cộng</span>
                    <strong>{total.toLocaleString()}₫</strong>
                  </li>
                </ul>
                <small className="text-muted">
                  Hỗ trợ thanh toán qua COD, MoMo, VNPay và PayPal.
                </small>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
