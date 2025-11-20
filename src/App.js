import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import { Container, Row, Col, Card, Button, Modal, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// ⭐ Composant pour afficher les étoiles
const StarRating = ({ rating }) => {
  return (
    <div>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} style={{ color: i < rating ? "#FFD700" : "#ccc", fontSize: "20px" }}>★</span>
      ))}
    </div>
  );
};

// ⭐ Page d'accueil (Home)
const Home = ({ movies, setMovies }) => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [searchTitle, setSearchTitle] = useState("");
  const [filterNote, setFilterNote] = useState("");
  const [newMovie, setNewMovie] = useState({ title: "", description: "", posterURL: "", note: 1, trailerURL: "" });

  const handleAddMovie = () => {
    if (newMovie.note < 1 || newMovie.note > 5) {
      alert("La note doit être entre 1 et 5 !");
      return;
    }
    setMovies([...movies, newMovie]);
    setNewMovie({ title: "", description: "", posterURL: "", note: 1, trailerURL: "" });
    handleClose();
  };

  const filteredMovies = movies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
      (filterNote === "" || movie.note === Number(filterNote))
    );
  });

  return (
    <Container className="mt-5">
      <div className="text-center mb-4">
        <h1 className="app-title">🎬 MovieBook</h1>
        <Button variant="primary" onClick={handleShow}>➕ Ajouter un film</Button>
      </div>

      {/* Filtre */}
      <Row className="mb-4">
        <Col md={6}>
          <Form.Control
            type="text"
            placeholder="🔍 Rechercher par titre..."
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
        </Col>
        <Col md={4}>
          <Form.Select value={filterNote} onChange={(e) => setFilterNote(e.target.value)}>
            <option value="">Filtrer par note</option>
            <option value="1">1 étoile</option>
            <option value="2">2 étoiles</option>
            <option value="3">3 étoiles</option>
            <option value="4">4 étoiles</option>
            <option value="5">5 étoiles</option>
          </Form.Select>
        </Col>
      </Row>

      {/* Liste des films */}
      <Row>
        {filteredMovies.length === 0 && <h4 className="text-center text-danger">Aucun film trouvé 😢</h4>}
        {filteredMovies.map((movie, index) => (
          <Col key={index} md={4} className="mb-4">
            <Card
              className="shadow-sm movie-card"
              style={{ transition: "0.3s", transform: "scale(1)", cursor: "pointer" }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <Link to={`/movie/${index}`} style={{ textDecoration: "none", color: "inherit" }}>
                <Card.Img variant="top" src={movie.posterURL} height="350" style={{ objectFit: "cover" }} />
                <Card.Body>
                  <Card.Title>{movie.title}</Card.Title>
                  <Card.Text>{movie.description}</Card.Text>
                  <StarRating rating={movie.note} />
                </Card.Body>
              </Link>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Modal d'ajout */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton><Modal.Title>Ajouter un film</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Titre</Form.Label>
              <Form.Control type="text" placeholder="Titre du film" value={newMovie.title}
                onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control type="text" placeholder="Description" value={newMovie.description}
                onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>URL du Poster</Form.Label>
              <Form.Control type="text" placeholder="URL de l'image" value={newMovie.posterURL}
                onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>URL de la bande-annonce</Form.Label>
              <Form.Control type="text" placeholder="URL de la vidéo" value={newMovie.trailerURL}
                onChange={(e) => setNewMovie({ ...newMovie, trailerURL: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Note (1 → 5)</Form.Label>
              <Form.Control type="number" min="1" max="5" value={newMovie.note}
                onChange={(e) => setNewMovie({ ...newMovie, note: Number(e.target.value) })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Annuler</Button>
          <Button variant="success" onClick={handleAddMovie}>Ajouter</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

// ⭐ Page détails simplifiée
const MovieDetail = ({ movies }) => {
  const { id } = useParams();
  const movie = movies[id];

  if (!movie) return <h2>Film introuvable</h2>;

  return (
    <Container className="mt-5 text-center">
      <h2>{movie.title}</h2>
      <p className="mt-3">{movie.description}</p>
      {movie.trailerURL && (
        <div className="mt-3">
          <iframe
            width="100%"
            height="400"
            src={movie.trailerURL}
            title="Trailer"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      )}
      <Button as={Link} to="/" variant="primary" className="mt-3">
        ⬅ Retour à l'accueil
      </Button>
    </Container>
  );
};

// ⭐ App principale avec Router
function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Un voyage dans les rêves.",
      posterURL: "https://image.tmdb.org/t/p/original/DaNRMZskVejsye2msqqwDuyOjk.jpg",
      note: 5,
      trailerURL: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      title: "Interstellar",
      description: "Voyage à travers l'espace et le temps.",
      posterURL: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
      note: 5,
      trailerURL: "https://www.youtube.com/embed/zSWdZVtXT7E",
    },
    {
      title: "Avatar",
      description: "L'exploration de Pandora.",
      posterURL: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
      note: 4,
      trailerURL: "https://www.youtube.com/embed/5PSNL1qE6VY",
    },
    {
      title: "Titanic",
      description: "Une histoire d'amour tragique.",
      posterURL: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
      note: 5,
      trailerURL: "https://www.youtube.com/embed/kVrqfYjkTdQ",
    },
    {
      title: "Joker",
      description: "La naissance d'une légende sombre.",
      posterURL: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
      note: 4,
      trailerURL: "https://www.youtube.com/embed/zAGVQLHvwOY",
    },
    {
      title: "Avengers Endgame",
      description: "La fin d'une saga épique.",
      posterURL: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
      note: 5,
      trailerURL: "https://www.youtube.com/embed/TcMBFSGVi1c",
    },
  ]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home movies={movies} setMovies={setMovies} />} />
        <Route path="/movie/:id" element={<MovieDetail movies={movies} />} />
      </Routes>
    </Router>
  );
}

export default App;
