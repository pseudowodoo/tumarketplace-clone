import React from "react";
import { createRoot } from "react-dom/client";
import Card from "./components/Card";
import Weather from "./components/Weather";
import { TSHIRT_COLLECTION } from "./utils/tshirt";
import "./styles/App.css";

const App: React.FC = () => {
  const cards = TSHIRT_COLLECTION.map((tshirt, index) => (
    <Card 
      key={index} 
      color={tshirt.color}
      title={tshirt.title}
    />
  ));

  return (
    <div>
      <h1>Amazing Tees Shop</h1>
      <Weather />
      <div className="cards-container">
        {cards}
      </div>
    </div>
  );
};

if (typeof window !== "undefined") {
  const container = document.getElementById("root");
  if (container) {
    const root = createRoot(container);
    root.render(<App />);
  }
}

export default App;
