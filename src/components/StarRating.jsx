import React from "react";
import { FaStar } from "react-icons/fa";

// Affiche 5 étoiles colorées selon la note reçue (entier 1-5).
const StarRating = ({ rating }) => {
  return (
    <div style={{ color: "#ffc107" }}>
      {Array.from({ length: 5 }, (_, i) => (
        <FaStar key={i} size={20} color={i < rating ? "#ffc107" : "#e4e5e9"} />
      ))}
    </div>
  );
};

export default StarRating;
