import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const ProfileEdit = () => {
  // 🧱 State khởi tạo có cả address mặc định (tránh undefined)
  const [user, setUser] = useState({
    email: "",
    mobileNumber: "",
    firstName: "",
    lastName: "",
    address: {
      buildingName: "",
      city: "",
      state: "",
      country: "",
      pincode: "",
      street: "",
    },
  });

  const [originalUser, setOriginalUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  const email = "nongnoc1990@gmail.com"; // 👈 Email user đăng nhập

  // 📦 Lấy dữ liệu người dùng
  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/public/users/email/${email}`)
      .then((res) => {
        setUser(res.data);
        setOriginalUser(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [email]);

  // ✏️ Khi người dùng nhập
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Nếu field nằm trong address
    if (
      [
        "buildingName",
        "city",
        "state",
        "country",
        "pincode",
        "street",
      ].includes(name)
    ) {
      setUser((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [name]: value,
        },
      }));
    } else {
      setUser((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // 💾 Khi bấm Lưu
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:8080/api/public/users/email/${email}`, user)
      .then(() => {
        alert("✅ Cập nhật thông tin thành công!");
        setIsEditing(false);
        setOriginalUser(user);
      })
      .catch((err) => alert("❌ Cập nhật thất bại: " + err.message));
  };

  // ❌ Khi bấm Hủy
  const handleCancel = () => {
    if (originalUser) {
      setUser(originalUser);
    }
    setIsEditing(false);
  };

  // ⏳ Loading khi chưa có dữ liệu
  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Đang tải thông tin người dùng...</p>
      </div>
    );
  }

  // 🧾 Giao diện chính
  return (
    <div className="container mt-5">
      <h3 className="mb-4 text-center">Thông tin cá nhân</h3>
      <div className="card shadow p-4">
        {/* 🔘 Nút Chỉnh sửa / Hủy / Lưu */}
        <div className="d-flex justify-content-end mb-3">
          {!isEditing ? (
            <button
              className="btn btn-secondary"
              onClick={() => setIsEditing(true)}
            >
              Chỉnh sửa
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-danger me-2"
                onClick={handleCancel}
              >
                Hủy
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                onClick={handleSubmit}
              >
                Lưu thay đổi
              </button>
            </>
          )}
        </div>

        {/* 🧩 Form thông tin */}
        <form onSubmit={handleSubmit}>
          <div className="row">
            {/* Email */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={user.email}
                disabled
              />
            </div>

            {/* Số điện thoại */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Số điện thoại</label>
              <input
                type="text"
                name="mobileNumber"
                className="form-control"
                value={user.mobileNumber || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Họ */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Họ</label>
              <input
                type="text"
                name="firstName"
                className="form-control"
                value={user.firstName || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Tên */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Tên</label>
              <input
                type="text"
                name="lastName"
                className="form-control"
                value={user.lastName || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Tòa nhà */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Tên tòa nhà</label>
              <input
                type="text"
                name="buildingName"
                className="form-control"
                value={user.address?.buildingName || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Thành phố */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Thành phố</label>
              <input
                type="text"
                name="city"
                className="form-control"
                value={user.address?.city || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Tỉnh */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Tỉnh / Bang</label>
              <input
                type="text"
                name="state"
                className="form-control"
                value={user.address?.state || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Quốc gia */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Quốc gia</label>
              <input
                type="text"
                name="country"
                className="form-control"
                value={user.address?.country || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Mã bưu điện */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Mã bưu điện</label>
              <input
                type="text"
                name="pincode"
                className="form-control"
                value={user.address?.pincode || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Đường */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Địa chỉ (Đường)</label>
              <input
                type="text"
                name="street"
                className="form-control"
                value={user.address?.street || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileEdit;
