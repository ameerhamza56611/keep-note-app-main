import React from "react";
import IconButton from "@mui/material/IconButton";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import "./Style.css";

export default function Note(props) {
  return (
    <div className="note">
      {props.title ? <h2>{props.title}</h2> : null}
      <p>{props.content}</p>
      <div className="note_footer">
        <IconButton
          className="delete_btn"
          aria-label="Delete note"
          onClick={() => props.deleteItem(props.id)}
        >
          <DeleteOutlinedIcon fontSize="small" />
        </IconButton>
      </div>
    </div>
  );
}
