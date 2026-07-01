import React from "react";

const Order = () => {
  return (
    <>
      {/* ========================= SECTION PAGETOP ========================= */}
      <section className="section-pagetop bg-gray">
        <div className="container">
          <h2 className="title-page">My account</h2>
        </div>
      </section>
      {/* ========================= SECTION PAGETOP END ========================= */}

      {/* ========================= SECTION CONTENT ========================= */}
      <section className="section-content padding-y">
        <div className="container">
          <div className="row">
            <aside className="col-md-3">
              <nav className="list-group">
                <a className="list-group-item" href="page-profile-main.html">
                  Account overview
                </a>
                <a className="list-group-item" href="page-profile-address.html">
                  My Address
                </a>
                <a
                  className="list-group-item active"
                  href="page-profile-orders.html"
                >
                  My Orders
                </a>
                <a
                  className="list-group-item"
                  href="page-profile-wishlist.html"
                >
                  My wishlist
                </a>
                <a className="list-group-item" href="page-profile-seller.html">
                  My Selling Items
                </a>
                <a className="list-group-item" href="page-profile-setting.html">
                  Settings
                </a>
                <a className="list-group-item" href="page-index-1.html">
                  Log out
                </a>
              </nav>
            </aside>

            <main className="col-md-9">
              {/* Order Card */}
              {[1, 2].map((order, idx) => (
                <article className="card mb-4" key={idx}>
                  <header className="card-header">
                    <a href="#" className="float-right">
                      <i className="fa fa-print"></i> Print
                    </a>
                    <strong className="d-inline-block mr-3">
                      Order ID: 6123456789
                    </strong>
                    <span>Order Date: 16 December 2018</span>
                  </header>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-8">
                        <h6 className="text-muted">Delivery to</h6>
                        <p>
                          Michael Jackson <br />
                          Phone +1234567890 Email:{" "}
                          {order === 1
                            ? "myname@gmail.com"
                            : "myname@pixsellz.com"}
                          <br />
                          Location: Home number, Building name, Street 123
                          {order === 2 && ", Tashkent, UZB"}
                          <br />
                          P.O. Box: 100123
                        </p>
                      </div>
                      <div className="col-md-4">
                        <h6 className="text-muted">Payment</h6>
                        <span className="text-success">
                          <i className="fab fa-lg fa-cc-visa"></i> Visa ****
                          4216
                        </span>
                        <p>
                          Subtotal: $356 <br />
                          Shipping fee: $56 <br />
                          <span className="b">Total: $456</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="table-responsive">
                    <table className="table table-hover">
                      <tbody>
                        {[1, 2, 3].map((item, idx) => (
                          <tr key={idx}>
                            <td width="65">
                              <img
                                src={require(`../../assets/images/items/${item}.jpg`)}
                                alt={`Product ${item}`}
                                className="img-xs border"
                              />
                            </td>
                            <td>
                              <p className="title mb-0">
                                {item === 1
                                  ? "Product name goes here"
                                  : item === 2
                                  ? "Another name goes here"
                                  : "The name of the product goes here"}
                              </p>
                              <var className="price text-muted">
                                USD {item === 2 ? 15 : 145}
                              </var>
                            </td>
                            <td>
                              Seller <br />
                              {item === 1
                                ? "Nike clothing"
                                : item === 2
                                ? "ABC shop"
                                : "Wallmart"}
                            </td>
                            <td width="250">
                              <a href="#" className="btn btn-outline-primary">
                                Track order
                              </a>
                              <div className="dropdown d-inline-block">
                                <a
                                  href="#"
                                  data-toggle="dropdown"
                                  className="dropdown-toggle btn btn-outline-secondary"
                                >
                                  More
                                </a>
                                <div className="dropdown-menu dropdown-menu-right">
                                  <a href="#" className="dropdown-item">
                                    Return
                                  </a>
                                  <a href="#" className="dropdown-item">
                                    Cancel order
                                  </a>
                                </div>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              ))}
            </main>
          </div>
        </div>
      </section>
    </>
  );
};

export default Order;
