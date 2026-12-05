
import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import Desktop from "../Desktop.png";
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
<<<<<<< HEAD

        <span className="home-title">
          Evolve into rapture
          <span className="home-period">.</span>
        </span>
=======
>>>>>>> 4e5242d40ab2716f4a8a0972174f6cc091dc2669
      </button>
    );
  }
}

export default withRouter(Home);
