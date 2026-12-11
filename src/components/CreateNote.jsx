import React, { useState } from "react";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import "./Style.css";

export default function CreatNote(props) {
  const [expand, setExpand] = useState(false);
  const [note, setNote] = useState({ title: "", content: "" });

  const InputEvent = (event) => {
    const { name, value } = event.target;
    setNote((prevData) => ({ ...prevData, [name]: value }));
  };

  const addEvent = (e) => {
    e.preventDefault();
    if (!note.title.trim() && !note.content.trim()) return;
    props.passNote(note);
    setNote({ title: "", content: "" });
  };

  return (
    <div className="main_note" onDoubleClick={() => setExpand(false)}>
      <form onSubmit={addEvent}>
        {expand ? (
          <input
            type="text"
            name="title"
            value={note.title}
            onChange={InputEvent}
            placeholder="Title"
            autoComplete="off"
          />
        ) : null}
        <textarea
          rows={expand ? 3 : 1}
          name="content"
          value={note.content}
          onChange={InputEvent}
          placeholder="Take a note..."
          onClick={() => setExpand(true)}
        ></textarea>
        {expand ? (
          <div className="note_actions">
            <span className="hint">Double-click to close</span>
            <IconButton type="submit" className="add_btn" aria-label="Add note">
              <AddIcon />
            </IconButton>
          </div>
        ) : null}
      </form>
    </div>
  );
}
