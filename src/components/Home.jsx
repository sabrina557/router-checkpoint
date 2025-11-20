import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import MovieCard from "./MovieCard";
import AddMovieModal from "./AddMovieModal";

const Home = ({ movies, setMovies }) => {
  const [showModal, setShowModal] = useState(false);
  const [searchTitle, setSearchTitle] = useState("");
  const [filterNote, setFilterNote] = useState("");
  const navigate = useNavigate();

  const handleClick = (title) => navigate(`/movie/${encodeURIComponent(title)}`);

  const filtered = movies.filter(m =>
    m.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
    (filterNote === "" || m.note === Number(filterNote))
  );

  const addMovie = (movie) => setMovies([...movies, movie]);

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold">🎬 MovieBook</h1>
        <Button onClick={() => setShowModal(true)}>➕ Ajouter</Button>
      </div>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Control
            placeholder="Recherche par titre..."
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
        </Col>
        <Col md={3}>
          <Form.Select
            value={filterNote}
            onChange={(e) => setFilterNote(e.target.value)}
          >
            <option value="">Filtrer par note</option>
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
          </Form.Select>
        </Col>
      </Row>

      <Row>
        {filtered.map((movie, idx) => (
          <Col md={4} sm={6} xs={12} key={idx} className="mb-4">
            <div onClick={() => handleClick(movie.title)} style={{ cursor: "pointer" }}>
              <MovieCard movie={movie} />
            </div>
          </Col>
        ))}
      </Row>

      <AddMovieModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        addMovie={addMovie}
      />
    </Container>
  );
};

export default Home;
