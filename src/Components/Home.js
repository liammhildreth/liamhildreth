import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import Desktop from "../Desktop.png";
import "./Home.css";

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
      </button>
    );
  }
}

export default withRouter(Home);
