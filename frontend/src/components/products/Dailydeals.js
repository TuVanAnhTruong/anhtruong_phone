import React from "react";

const Dailydeals = () => {
  const deals = [
    { id: 1, badge: "10% OFF", title: "Just another product name", price: 45, oldPrice: 90, img: "9.jpg" },
    { id: 2, badge: "85% OFF", title: "Some item name here", price: 45, oldPrice: 90, img: "10.jpg" },
    { id: 3, badge: "10% OFF", title: "Great product name here", price: 45, oldPrice: 90, img: "11.jpg" },
    { id: 4, badge: "90% OFF", title: "Just another product name", price: 45, oldPrice: 90, img: "12.jpg" },
    { id: 5, badge: "20% OFF", title: "Just another product name", price: 45, oldPrice: 90, img: "5.jpg" },
    { id: 6, badge: "20% OFF", title: "Some item name here", price: 45, oldPrice: 90, img: "6.jpg" },
  ];

  return (
    <section className="padding-bottom">
      <header className="section-heading mb-4">
        <h3 className="title-section">Daily deals</h3>
      </header>

      <div className="row row-sm">
        {deals.map((deal) => (
          <div key={deal.id} className="col-xl-2 col-lg-3 col-md-4 col-6">
            <div className="card card-sm card-product-grid">
              <a href="#" className="img-wrap">
                <b className="badge badge-danger mr-1">{deal.badge}</b>
                <img
                  src={require(`../../assets/images/items/${deal.img}`)}
                  alt={deal.title}
                />
              </a>
              <figcaption className="info-wrap">
                <a href="#" className="title">{deal.title}</a>
                <div className="price-wrap">
                  <span className="price">${deal.price}</span>
                  <del className="price-old">${deal.oldPrice}</del>
                </div>
              </figcaption>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Dailydeals;
