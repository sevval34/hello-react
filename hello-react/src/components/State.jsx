import { pizzas } from "../data.js";
import { useState } from "react";
export default function State() {
  const [index, setIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);

  const pizza = pizzas[index];
  function handlePreviousClick() {
    if (index > 0) {
      setIndex(index - 1);
    } else {
      setIndex(pizzas.length - 1);
    }
  }

  function handleNextClick() {
    if (index < pizzas.length - 1) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
  }
  return (
    <div className="container">
      <button onClick={handlePreviousClick}> Previous </button>
      <button onClick={handleNextClick}>Next </button>

      <div className="card" style={{ width: "400px" }}>
        <img
          src={"/img/" + pizza.image}
          alt=""
          className="card-img-top p-2 p-md-3 border-bottom"
        />
        <div className="card-body">
          <h2 className="card-title">{pizza.title}</h2>
          <button
            className="btn btn-sm btn-outline-primary mb-2"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Daha Az" : "Daha Fazla"}
          </button>
          {showMore && <p className="card-text">{pizza.description}</p>}

          <span
            className={`badge ${pizza.price <= 200 ? "text-bg-danger" : "text-bg-primary"}`}
          >
            {pizza.price} TL
          </span>
        </div>
      </div>
    </div>
  );
}
