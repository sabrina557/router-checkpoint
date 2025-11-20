import React from "react";
import { FaStar } from "react-icons/fa";

const StarRating = ({ rating }) => (
  <div style={{ display: "flex", justifyContent: "center", marginTop: 5 }}>
    {Array.from({ length: 5 }, (_, i) => (
      <FaStar key={i} color={i < rating ? "#FFD700" : "#e4e5e9"} size={18} style={{ marginRight: 2 }} />
    ))}
  </div>
);

export default StarRating;
