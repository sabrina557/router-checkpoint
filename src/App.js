import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Modal, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// ⭐ Composant pour afficher les étoiles
// Chaque étoile est colorée selon si son index est inférieur à la note reçue en props.
const StarRating = ({ rating }) => {
  return (
    <div>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} style={{ color: i < rating ? "#FFD700" : "#ccc", fontSize: "20px" }}>
          ★
        </span>
      ))}
    </div>
  );
};

function App() {
  // Etat contrôlant la visibilité de la fenêtre modale d'ajout
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // ⭐ 6 Films par défaut
  // On stocke les films dans un tableau local pour simplifier la démo.
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Un voyage dans les rêves.",
      posterURL: "https://image.tmdb.org/t/p/original/DaNRMZskVejsye2msqqwDuyOjk.jpg",
      note: 5,
    },
    {
      title: "Interstellar",
      description: "Voyage à travers l'espace et le temps.",
      posterURL: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
      note: 5,
    },
    {
      title: "Avatar",
      description: "L'exploration de Pandora.",
      posterURL: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
      note: 4,
    },
    {
      title: "Titanic",
      description: "Une histoire d'amour tragique.",
      posterURL: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
      note: 5,
    },
    {
      title: "Joker",
      description: "La naissance d'une légende sombre.",
      posterURL: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
      note: 4,
    },
    {
      title: "Avengers Endgame",
      description: "La fin d'une saga épique.",
      posterURL: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
      note: 5,
    },
  ]);


  // ⭐ États des filtres
  // "searchTitle" gère la recherche textuelle, "filterNote" cible une note précise.
  const [searchTitle, setSearchTitle] = useState("");
  const [filterNote, setFilterNote] = useState("");

  // ⭐ États du formulaire d'ajout
  // Ce state temporaire contient les valeurs saisies avant de les valider.
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    note: 1,
  });

  // ⭐ Ajouter un film
  // Vérifie la note, fusionne avec les films existants et réinitialise le formulaire.
  const handleAddMovie = () => {
    if (newMovie.note < 1 || newMovie.note > 5) {
      alert("La note doit être entre 1 et 5 !");
      return;
    }
    setMovies([...movies, newMovie]);
    setNewMovie({ title: "", description: "", posterURL: "", note: 1 });
    handleClose();
  };

  // ⭐ FILTRAGE DES FILMS
  // On filtre dynamiquement dès que le titre ou la note sont modifiés.
  const filteredMovies = movies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
      (filterNote === "" || movie.note === Number(filterNote))
    );
  });

  return (
    <Container className="mt-5">

      {/* En-tête : titre principal + CTA pour ouvrir la modale */}
      <div className="text-center mb-4">
      <h1 className="app-title">🎬 MovieBook</h1>
        <Button variant="primary" onClick={handleShow}>
          ➕ Ajouter un film
        </Button>
      </div>

      {/* ⭐ Zone de filtre */}
      <Row className="mb-4">
        {/* Champ texte pour filtrer par titre */}
        <Col md={6}>
          <Form.Control
            type="text"
            placeholder="🔍 Rechercher par titre..."
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
        </Col>

        <Col md={4}>
          {/* Liste déroulante pour filtrer par note exacte */}
          <Form.Select
            value={filterNote}
            onChange={(e) => setFilterNote(e.target.value)}
          >
            <option value="">Filtrer par note</option>
            <option value="1">1 étoile</option>
            <option value="2">2 étoiles</option>
            <option value="3">3 étoiles</option>
            <option value="4">4 étoiles</option>
            <option value="5">5 étoiles</option>
          </Form.Select>
        </Col>
      </Row>

      {/* ⭐ Affichage des films filtrés */}
      <Row>
        {/* Message d'état si aucun résultat ne matche les filtres */}
        {filteredMovies.length === 0 && (
          <h4 className="text-center text-danger">Aucun film trouvé 😢</h4>
        )}

        {filteredMovies.map((movie, index) => (
          <Col key={index} md={4} className="mb-4">
            <Card
              className="shadow-sm movie-card"
              style={{
                transition: "0.3s",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              {/* Visuel du film */}
              <Card.Img variant="top" src={movie.posterURL} height="350" style={{ objectFit: "cover" }} />
              <Card.Body>
                {/* Métadonnées de chaque film */}
                <Card.Title>{movie.title}</Card.Title>
                <Card.Text>{movie.description}</Card.Text>
                <StarRating rating={movie.note} />
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* ⭐ Modal pour ajouter un film */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Ajouter un film</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Formulaire contrôlé synchronisé avec "newMovie" */}
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Titre</Form.Label>
              <Form.Control
                type="text"
                placeholder="Titre du film"
                value={newMovie.title}
                onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                placeholder="Description"
                value={newMovie.description}
                onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>URL du Poster</Form.Label>
              <Form.Control
                type="text"
                placeholder="URL de l'image"
                value={newMovie.posterURL}
                onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Note (1 → 5)</Form.Label>
              <Form.Control
                type="number"
                min="1"
                max="5"
                value={newMovie.note}
                onChange={(e) => setNewMovie({ ...newMovie, note: Number(e.target.value) })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          {/* Boutons d'annulation / validation */}
          <Button variant="secondary" onClick={handleClose}>
            Annuler
          </Button>
          <Button variant="success" onClick={handleAddMovie}>
            Ajouter
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default App;
