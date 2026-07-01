import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
    country: "",
    state: "",
    city: "",
    pincode: "",
    street: "",
    buildingName: "",
    agree: true,
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Mật khẩu không khớp!");
      return;
    }

    try {
      // Chuẩn bị dữ liệu UserDTO gửi lên backend
      const userData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        mobileNumber: formData.mobileNumber,
        password: formData.password,
        address: {
          country: formData.country,
          state: formData.state,
          city: formData.city,
          pincode: formData.pincode,
          street: formData.street,
          buildingName: formData.buildingName,
        },
      };

      const res = await axios.post(
        "http://localhost:8080/api/register",
        userData
      );

      const token = res.data["jwt-token"];
      localStorage.setItem("token", token);

      navigate("/page-user-login");
    } catch (err) {
      console.error(err);
      setError("Đăng ký thất bại! Vui lòng thử lại.");
    }
  };

  return (
    <section className="section-content padding-y">
      <div
        className="card mx-auto"
        style={{ maxWidth: "520px", marginTop: "40px" }}
      >
        <article className="card-body">
          <header className="mb-4">
            <h4 className="card-title">Sign up</h4>
          </header>

          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col form-group">
                <label>First name</label>
                <input
                  type="text"
                  className="form-control"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col form-group">
                <label>Last name</label>
                <input
                  type="text"
                  className="form-control"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="text"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            <h6 className="mt-3 mb-2">Address</h6>

            <div className="row">
              <div className="col-md-6 form-group">
                <label>Country</label>
                <input
                  type="text"
                  className="form-control"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6 form-group">
                <label>State</label>
                <input
                  type="text"
                  className="form-control"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 form-group">
                <label>City</label>
                <input
                  type="text"
                  className="form-control"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6 form-group">
                <label>Pincode</label>
                <input
                  type="text"
                  className="form-control"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 form-group">
                <label>Street</label>
                <input
                  type="text"
                  className="form-control"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6 form-group">
                <label>Building Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="buildingName"
                  value={formData.buildingName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="row">
              <div className="form-group col-md-6">
                <label>Password</label>
                <input
                  className="form-control"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group col-md-6">
                <label>Confirm Password</label>
                <input
                  className="form-control"
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {error && <p className="text-danger small">{error}</p>}

            <div className="form-group mt-3">
              <button type="submit" className="btn btn-primary btn-block">
                Register
              </button>
            </div>

            <div className="form-group">
              <label className="custom-control custom-checkbox">
                <input
                  type="checkbox"
                  className="custom-control-input"
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                  required
                />
                <div className="custom-control-label">
                  I agree with <a href="#">terms and conditions</a>
                </div>
              </label>
            </div>
          </form>
        </article>
      </div>

      <p className="text-center mt-4">
        Have an account? <Link to="/page-user-login">Sign In</Link>
      </p>
      <br />
      <br />
    </section>
  );
};

export default Register;
