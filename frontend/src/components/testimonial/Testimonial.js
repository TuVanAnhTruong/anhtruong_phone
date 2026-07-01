import React from "react";

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    role: "Customer",
    comment: "Great products! Fast delivery and amazing quality.",
    img: "avatar1.jpg",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Customer",
    comment: "I love this store. Highly recommend to everyone!",
    img: "avatar2.jpg",
  },
  {
    id: 3,
    name: "Alice Johnson",
    role: "Customer",
    comment: "Excellent customer service and wonderful items.",
    img: "avatar3.jpg",
  },
];

const Testimonial = () => {
  return (
    <section className="padding-bottom">
      <header className="section-heading mb-4">
        <h3 className="title-section">Testimonials</h3>
      </header>

      <div className="row">
        {testimonials.map((t) => (
          <div key={t.id} className="col-md-4 col-sm-6 mb-3">
            <div className="card card-body text-center">
              <img
                src={require(`../../assets/images/avatars/${t.img}`)}
                alt={t.name}
                className="rounded-circle mb-2"
                style={{ width: "80px", height: "80px", objectFit: "cover" }}
              />
              <p className="mb-1">"{t.comment}"</p>
              <strong>{t.name}</strong>
              <div className="text-muted">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
