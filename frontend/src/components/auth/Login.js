import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  // State lưu email & password
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  // State hiển thị lỗi hoặc thông báo
  const [error, setError] = useState("");

  // Hàm cập nhật input
  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  // Hàm xử lý khi submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Gọi API đăng nhập
      const res = await axios.post(
        "http://localhost:8080/api/login",
        credentials
      );

      // Lấy JWT token từ response
      const token = res.data["jwt-token"];

      // Sau khi lưu token
      localStorage.setItem("token", token);

      // ✅ Hiển thị thông báo
      toast.success("Đăng nhập thành công!", {
        position: "top-right",
        autoClose: 2000, // tự tắt sau 2s
      });

      // Điều hướng về trang chủ sau 1.5s
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      console.error(err);
      setError("Email hoặc mật khẩu không đúng!");
    }
  };

  return (
    <section
      className="section-content padding-y"
      style={{ minHeight: "84vh" }}
    >
      <div
        className="card mx-auto"
        style={{ maxWidth: "380px", marginTop: "100px" }}
      >
        <div className="card-body">
          <h4 className="card-title mb-4">Sign in</h4>

          {/* Form đăng nhập */}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                name="email"
                className="form-control"
                placeholder="Email"
                type="email"
                value={credentials.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                name="password"
                className="form-control"
                placeholder="Password"
                type="password"
                value={credentials.password}
                onChange={handleChange}
                required
              />
            </div>

            {/* Hiển thị lỗi nếu có */}
            {error && <p className="text-danger small">{error}</p>}

            <div className="form-group d-flex justify-content-between align-items-center">
              <label className="custom-control custom-checkbox m-0">
                <input
                  type="checkbox"
                  className="custom-control-input"
                  defaultChecked
                />
                <div className="custom-control-label">Remember</div>
              </label>
              <a href="#" className="text-right">
                Forgot password?
              </a>
            </div>

            <div className="form-group">
              <button type="submit" className="btn btn-primary btn-block">
                Login
              </button>
            </div>
          </form>
        </div>
      </div>

      <p className="text-center mt-4">
        Don't have an account? <Link to="/page-user-register">Sign up</Link>
      </p>

      <br />
      <br />
      <ToastContainer />
    </section>
  );
};

export default Login;
