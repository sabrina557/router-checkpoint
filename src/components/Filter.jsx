import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

// Barre de filtrage combinant texte + rating par étoiles.
const Filter = ({ setTitleFilter, setRateFilter }) => {
  // Permet d'avoir un retour visuel quand l'utilisateur survole une étoile.
  const [hover, setHover] = useState(null);

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Filtrer par titre..."
        onChange={(e) => setTitleFilter(e.target.value)}
        style={{ marginRight: "10px" }}
      />

      {/* Étoiles pour filtrer */}
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;

        return (
          <FaStar
            key={index}
            size={25}
            color={ratingValue <= (hover ?? 0) ? "#ffc107" : "#e4e5e9"}
            style={{ cursor: "pointer" }}
            // Clic = applique définitivement le filtre de note.
            onClick={() => setRateFilter(ratingValue)}
            onMouseEnter={() => setHover(ratingValue)}
            onMouseLeave={() => setHover(null)}
          />
        );
      })}
    </div>
  );
};

export default Filter;
