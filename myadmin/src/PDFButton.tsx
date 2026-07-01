import { BlobProvider } from "@react-pdf/renderer";
import { useEffect, useState } from "react";
import { HiOutlinePrinter } from "react-icons/hi";
import MyDocument from "./MyDocument";

const PDFButton = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const cartId = localStorage.getItem("cartId");
      const token = localStorage.getItem("jwt-token");
      const username = localStorage.getItem("username");

      if (!cartId) {
        setError(new Error("No cart ID found in localStorage"));
        setLoading(false);
        return;
      }
      if (!token) {
        setError(new Error("No token found in localStorage"));
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:8080/api/public/users/${username}/carts/${cartId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok) throw new Error("Network response was not ok");

        const result = await response.json();
        setData(result);
      } catch (err: any) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const styles = {
    btn: {
      borderRadius: "3px",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "6px",
      padding: "6px 14px",
      fontSize: "13px",
      color: "#FFD700",
      fontWeight: "700",
      cursor: "pointer",
      backgroundColor: "transparent",
      border: "1px solid #FFD700",
      textDecoration: "none",
      transition: "all 0.3s ease",
    },
    hover: {
      backgroundColor: "#FFD700",
      color: "black",
    },
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.backgroundColor = styles.hover.backgroundColor;
    e.currentTarget.style.color = styles.hover.color;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.backgroundColor = styles.btn
      .backgroundColor as string;
    e.currentTarget.style.color = styles.btn.color as string;
  };

  const username = localStorage.getItem("username") || "";

  return (
    <BlobProvider document={<MyDocument data={data} username={username} />}>
      {({ url }) => (
        <a
          href={url || ""}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.btn}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <HiOutlinePrinter size={17} />
          <span>PRINT</span>
        </a>
      )}
    </BlobProvider>
  );
};

export default PDFButton;
