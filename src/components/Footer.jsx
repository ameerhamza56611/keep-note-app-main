import React from "react";
import "./Style.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>&copy; {year} Keep Note. All rights reserved.</p>
    </footer>
  );
}
