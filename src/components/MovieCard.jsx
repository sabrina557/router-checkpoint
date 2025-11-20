import React from "react";
import Card from "react-bootstrap/Card";
import StarRating from "./StarRating";

const MovieCard = ({ movie }) => {
  return (
    <Card className="shadow-sm h-100">
      <Card.Img variant="top" src={movie.posterURL} height="350" style={{ objectFit: "cover" }} />
      <Card.Body className="d-flex flex-column align-items-center text-center">
        <Card.Title>{movie.title}</Card.Title>
        <Card.Text>{movie.description}</Card.Text>
        <StarRating rating={movie.note} />
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
