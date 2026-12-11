import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CreateNote from "./components/CreateNote";
import Note from "./components/Note";

function App() {

  const [addItem, setAddItem] = useState([]);

  const addNote = (note) => {
    setAddItem((prevData) => [...prevData, note]);
  };

  const onDelete = (id) => {
  setAddItem((oldData) =>
    oldData.filter((currdata, indx) => {
      return indx !== id;
    })
  );
};

  return (
    <>
      <Header />

      <main className="page">
        <CreateNote passNote={addNote} />

        {addItem.length === 0 ? (
          <p className="empty">Notes you add appear here</p>
        ) : (
          <div className="notes_grid">
            {addItem.map((val, index) => (
              <Note
                key={index}
                id={index}
                title={val.title}
                content={val.content}
                deleteItem={onDelete}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;