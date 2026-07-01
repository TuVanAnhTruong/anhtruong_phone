import React, { useEffect, useState } from "react";
import axios from "axios";

const Content = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/public/contents/1")
      .then((res) => setContent(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!content) return <p>Đang tải...</p>;

  return (
    <>
      <section className="section-pagetop bg-light">
        <div className="container">
          <h2 className="title-page">{content.title}</h2>
        </div>
      </section>

      <section className="section-content bg-white padding-y">
        <div className="container">
          <p>{content.body}</p>
          <a
            href="#"
            onClick={() => window.history.back()}
            className="btn btn-light"
          >
            &laquo; Go back
          </a>
        </div>
      </section>
    </>
  );
};

export default Content;
