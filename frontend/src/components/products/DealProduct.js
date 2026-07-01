import React from "react";

const DealProduct = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
          <div>
            <h3 className="mb-1">Deals and Offers</h3>
            <p className="text-muted mb-0">Hygiene equipments</p>
          </div>
          <div className="d-flex gap-3 mt-3 mt-md-0">
            <div className="text-center">
              <span className="fs-4 fw-bold">04</span>
              <div className="small text-muted">Days</div>
            </div>
            <div className="text-center">
              <span className="fs-4 fw-bold">12</span>
              <div className="small text-muted">Hours</div>
            </div>
            <div className="text-center">
              <span className="fs-4 fw-bold">58</span>
              <div className="small text-muted">Min</div>
            </div>
            <div className="text-center">
              <span className="fs-4 fw-bold">02</span>
              <div className="small text-muted">Sec</div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {[
            { img: "3.jpg", title: "Summer clothes", discount: "-20%" },
            { img: "4.jpg", title: "Some category", discount: "-5%" },
            { img: "5.jpg", title: "Another category", discount: "-20%" },
            { img: "6.jpg", title: "Home apparel", discount: "-15%" },
            { img: "7.jpg", title: "Smart watches", discount: "-10%" },
          ].map((item, index) => (
            <div key={index} className="col-6 col-md-4 col-lg-2">
              <div className="card h-100 shadow-sm">
                <img
                  src={require(`../../assets/images/items/${item.img}`)}
                  className="card-img-top"
                  alt={item.title}
                />
                <div className="card-body p-2 text-center">
                  <h6 className="card-title text-truncate mb-1">
                    {item.title}
                  </h6>
                  <span className="badge bg-danger">{item.discount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DealProduct;
