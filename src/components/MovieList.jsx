import React from "react";
import MovieCard from "./MovieCard";
import { Container, Row, Col } from "react-bootstrap";

// Liste responsive de cartes films.
const MovieList = ({ movies }) => {
  return (
    <Container>
      <Row>
        {movies.map((movie, index) => (
          <Col md={4} key={index} className="mb-4 d-flex justify-content-center">
            {/* Chaque film est délégué à MovieCard pour l'affichage détaillé */}
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MovieList;
