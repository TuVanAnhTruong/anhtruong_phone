import React from "react";
import { useNavigate } from "react-router-dom";

const HeaderButton = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  };

  return (
    <div className="col col-lg col-md flex-grow-0 dropdown text-end">
      <button
        className="btn btn-block btn-light dropdown-toggle"
        type="button"
        id="userDropdown"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {isLoggedIn ? "Tài khoản" : "Đăng nhập"}
      </button>

      <ul
        className="dropdown-menu dropdown-menu-end"
        aria-labelledby="userDropdown"
      >
        {!isLoggedIn ? (
          <li>
            <button
              className="dropdown-item"
              onClick={() => navigate("/page-user-login")}
            >
              Đăng nhập
            </button>
          </li>
        ) : (
          <>
            <li>
              <button
                className="dropdown-item"
                onClick={() => navigate("/page-profile")}
              >
                Tài khoản của tôi
              </button>
            </li>
            {/* <li>
              <button
                className="dropdown-item"
                onClick={() => navigate("/cart")}
              >
                Giỏ hàng của tôi
              </button>
            </li> */}
            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <button
                className="dropdown-item text-danger"
                onClick={handleLogout}
              >
                Đăng xuất
              </button>
            </li>
          </>
        )}
      </ul>
    </div>
  );
};

export default HeaderButton;
