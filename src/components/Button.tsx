import React from "react";
import "../styles/Button.css";

interface ButtonProps {
  text: string;
  url: string;
}

const Button: React.FC<ButtonProps> = ({ text, url }) => {
  const handleClick = () => {
    window.location.href = url;
  };

  return (
    <button className="button" onClick={handleClick}>
      {text}
    </button>
  );
};

export default Button;
