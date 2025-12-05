import React from "react";
import "./Footer.scss";

export default function Footer() {
  return (
    <div className="footer-div">
      <p className="footer-text">© {new Date().getFullYear()} Samba Raju</p>
    </div>
  );
}
