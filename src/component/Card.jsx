import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';



function Card() {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <img src="/frontend/images/download (2).jfif" className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">Card Title</h5>
        <p className="card-text">Some quick example text.</p>
        <button className="btn btn-primary">Click</button>
      </div>
    </div>
  );
}

export default Card;