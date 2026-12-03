import React, { Component } from "react";
import "./Home.css";

class Home extends Component {
  render() {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100 w-100">
        <a
          href="https://docs.google.com/document/d/1qWUFG_meNSumo9E-IB4Y4nZV7lWaTkR-8fo7OPnVSnI/edit?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="home-text text-decoration-none text-reset"
        >
          Evolve into rapture.
        </a>
      </div>
    );
  }
}

export default Home;
