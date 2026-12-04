import React, { Component } from "react";
import { withRouter } from "react-router-dom";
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

      </button>
    );
  }
}

export default withRouter(Home);
