import React, { useEffect, useState } from "react";
import axios from "axios";

const ProfileMain = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("http://localhost:8080/api/user/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!user) {
    return (
      <section className="section-content padding-y">
        <div className="container text-center mt-5">
          <h4>Vui lòng đăng nhập để xem thông tin tài khoản</h4>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* ========================= SECTION PAGETOP ========================= */}
      <section className="section-pagetop bg-gray">
        <div className="container">
          <h2 className="title-page">My account</h2>
        </div>
      </section>

      {/* ========================= SECTION CONTENT ========================= */}
      <section className="section-content padding-y">
        <div className="container">
          <div className="row">
            {/* Sidebar */}
            <aside className="col-md-3">
              <nav className="list-group">
                <a className="list-group-item active" href="#">
                  Account overview
                </a>
                <a className="list-group-item" href="#">
                  My Address
                </a>
                <a className="list-group-item" href="#">
                  My Orders
                </a>
                <a className="list-group-item" href="#">
                  Wishlist
                </a>
                <a className="list-group-item" href="#">
                  Settings
                </a>
                <a
                  className="list-group-item"
                  href="/"
                  onClick={() => {
                    localStorage.removeItem("token");
                    window.location.reload();
                  }}
                >
                  Log out
                </a>
              </nav>
            </aside>

            {/* Main content */}
            <main className="col-md-9">
              <article className="card mb-3">
                <div className="card-body">
                  <figure className="icontext">
                    <div className="icon">
                      <img
                        className="rounded-circle img-sm border"
                        src={require("../../assets/images/avatars/lanngoc.png")}
                        alt="avatar"
                      />
                    </div>
                    <div className="text">
                      <strong>
                        {user.firstName} {user.lastName}
                      </strong>
                      <br />
                      <p className="mb-2">{user.email}</p>
                      <a href="/profile-edit" className="btn btn-light btn-sm">
                        Edit
                      </a>
                    </div>
                  </figure>

                  <hr />
                  <p>
                    <i className="fa fa-map-marker text-muted"></i> &nbsp; My
                    address:
                    <br />
                    {user.address?.buildingName}, {user.address?.street},{" "}
                    {user.address?.city}, {user.address?.state},{" "}
                    {user.address?.country}, {user.address?.pincode} &nbsp;
                  </p>
                </div>
              </article>
            </main>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProfileMain;
