import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import "./Home.css";
import Desktop from "../Desktop.png";

class Home extends Component {

  render() {
    return (
      <div className="home-link">

        <img src={Desktop} alt="" className="home-image" />

        <span className="home-title">
          Evolve into rapture
          <span className="home-period">.</span>
        </span>
        </div>
    );
  }
}

export default withRouter(Home);