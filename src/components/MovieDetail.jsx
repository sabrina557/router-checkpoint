import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Button } from "react-bootstrap";

const MovieDetail = ({ movies }) => {
  const { title } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.title === title);

  if (!movie) return <h2>Film non trouvé</h2>;

  return (
    <Container className="mt-5 text-center">
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>

      <div className="my-4 d-flex justify-content-center">
        <iframe
          width="560"
          height="315"
          src={movie.trailerURL}
          title={movie.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      <Button variant="primary" onClick={() => navigate("/")}>Retour à l'accueil</Button>
    </Container>
  );
};

export default MovieDetail;
