import { pizzas } from "../data.js";
export default function Events() {
  let index = 0;
  let pizza = pizzas[index];

  function handlePreviousClick() {
    alert("Geri Butonu");
  }

  function handleNextClick() {
    alert("İleri Butonu");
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
          <p className="card-text">{pizza.description}</p>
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
