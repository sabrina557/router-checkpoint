import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

// Version modale du formulaire d'ajout, utilisée par App.js
const AddMovieModal = ({ show, handleClose, addMovie }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // On transmet les nouvelles valeurs au parent avant de fermer la modale.
    addMovie({ title, description, posterURL, note: Number(note) });

    setTitle("");
    setDescription("");
    setPosterURL("");
    setNote("");

    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Ajouter un film</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Control
            placeholder="Titre"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <Form.Control
            style={{ marginTop: "10px" }}
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <Form.Control
            style={{ marginTop: "10px" }}
            placeholder="Poster URL"
            value={posterURL}
            onChange={(e) => setPosterURL(e.target.value)}
            required
          />

          <Form.Control
            type="number"
            style={{ marginTop: "10px" }}
            placeholder="Note (0-5)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            required
          />

          <Button type="submit" variant="success" style={{ marginTop: "15px" }}>
            Ajouter
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AddMovieModal;
