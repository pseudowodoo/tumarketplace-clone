import React, { useEffect, useRef } from "react";
import { renderTShirt } from "../utils/tshirt";
import Button from "./Button";
import "../styles/Card.css";

interface CardProps {
  color: string;
  title: string;
}

const Card: React.FC<CardProps> = ({ color, title }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      renderTShirt(canvasRef.current, color);
    }
  }, [color]);

  return (
    <div className="card">
      <canvas
        ref={canvasRef}
        width={150}
        height={150}
      />
      <h2>{title}</h2>
      <Button text="Add to cart" url="/cart.html" />
    </div>
  );
};

export default Card;
