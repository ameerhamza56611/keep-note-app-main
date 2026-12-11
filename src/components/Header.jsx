import React from "react";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import "./Style.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header_inner">
        <span className="brand_icon">
          <LightbulbOutlinedIcon fontSize="medium" />
        </span>
        <h1>Keep Note</h1>
      </div>
    </header>
  );
};

export default Header;
