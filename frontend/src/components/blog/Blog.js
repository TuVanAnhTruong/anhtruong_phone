import React from "react";

const blogs = [
  {
    id: 1,
    title: "Top 10 Summer Fashion Trends",
    date: "Oct 20, 2025",
    img: "1.jpg",
  },
  {
    id: 2,
    title: "How to Decorate Your Home Like a Pro",
    date: "Oct 15, 2025",
    img: "2.jpg",
  },
  {
    id: 3,
    title: "Best Accessories for Men in 2025",
    date: "Oct 10, 2025",
    img: "3.jpg",
  },
];

const Blog = () => {
  return (
    <section className="padding-bottom">
      <header className="section-heading mb-4">
        <h3 className="title-section">Latest Blog Posts</h3>
      </header>

      <div className="row">
        {blogs.map((b) => (
          <div key={b.id} className="col-md-4 col-sm-6 mb-3">
            <div className="card card-product-grid">
              <a href="#" className="img-wrap">
                <img
                  src={require(`../../assets/images/posts/${b.img}`)}
                  alt={b.title}
                />
              </a>
              <figcaption className="info-wrap p-3">
                <div className="text-muted small mb-1">{b.date}</div>
                <a href="#" className="title">{b.title}</a>
              </figcaption>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;
