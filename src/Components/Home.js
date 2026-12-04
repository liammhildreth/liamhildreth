import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import "@fontsource/cormorant-garamond/400.css";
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
        <span className="home-title">
          Evolve into rapture<span className="home-period">.</span>
        </span>
      </button>
    );
  }
}

export default withRouter(Home);
