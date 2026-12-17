import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import "./Home.css";
import Desktop from "../Desktop.png";



class Home extends Component {
  handleClick = () => {
    this.props.history.push("/morphosis");
  };

  render() {
    return (
      <button
        type="button"
        className="home-link"
        onClick={this.handleClick}
        aria-label="Evolve into rapture."
      >
        <img src={Desktop} alt="" className="home-image" />

        <span className="home-title">
          Evolve into rapture
          <span className="home-period">.</span>
        </span>
      </button>
    );
  }
}

export default withRouter(Home);