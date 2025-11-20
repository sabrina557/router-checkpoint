import React from "react";
import Card from "react-bootstrap/Card";
import StarRating from "./StarRating";
import "./MovieCard.css"; // <--- IMPORTANT : importer le CSS

// Carte autonome, reçoit un objet "movie" déjà filtré.
const MovieCard = ({ movie }) => {
  return (
    <Card className="movie-card">
      {/* on wrap l'image pour contrôler son centrage et taille */}
      <div className="movie-image-wrap">
        <Card.Img
          variant="top"
          src={movie.posterURL}
          alt={movie.title}
          className="movie-image"
        />
      </div>

      {/* corps centré verticalement et horizontalement */}
      <Card.Body className="movie-card-body">
        <Card.Title className="movie-title">{movie.title}</Card.Title>
        <Card.Text className="movie-desc">{movie.description}</Card.Text>

        <div className="movie-rating">
          <StarRating rating={movie.note} />
        </div>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
