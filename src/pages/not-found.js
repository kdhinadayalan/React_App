import React from "react";
import { Link } from "react-router-dom";
import "./not-found.css";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h2> 404 - Page Not Found</h2>
      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "1rem",
          padding: "0.6rem 1.2rem",
          background: "#4cafef",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
         Go Back Home
      </Link>
    </div>
  );
}
