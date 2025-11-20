import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";

// Formulaire minimaliste d'ajout utilisé hors modal.
const AddMovie = ({ addMovie }) => {
  // Etats contrôlant chaque champ du formulaire.
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // On convertit explicitement la note pour rester cohérent avec les comparaisons numériques.
    addMovie({ title, description, posterURL, note: Number(note) });

    // Reset du formulaire après ajout.
    setTitle("");
    setDescription("");
    setPosterURL("");
    setNote("");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group>
        <Form.Control
          placeholder="Titre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group>
        <Form.Control
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          style={{ marginTop: "10px" }}
        />
      </Form.Group>

      <Form.Group>
        <Form.Control
          placeholder="URL du poster"
          value={posterURL}
          onChange={(e) => setPosterURL(e.target.value)}
          required
          style={{ marginTop: "10px" }}
        />
      </Form.Group>

      <Form.Group>
        <Form.Control
          type="number"
          placeholder="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          required
          style={{ marginTop: "10px" }}
        />
      </Form.Group>

      <Button variant="primary" type="submit" style={{ marginTop: "10px" }}>
        Ajouter
      </Button>
    </Form>
  );
};

export default AddMovie;
