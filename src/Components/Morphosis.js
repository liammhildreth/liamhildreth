import React, { Component } from "react";
import "./Morphosis.css";
import { Link } from "react-router-dom";

class Morphosis extends Component {
  render() {
    return (
      <div className="morphosis-page morphosis-content">
        <header>
          <Link className="morphosis-link" to="/">
            ← Rapture
          </Link>
        </header>
        <div className="life-source-space" aria-hidden="true" />
        <p>
          Morphosis of mathematical life from physically interfaced to rapture
          presented through the command line cracking. Evolution instead of
          always being in the perfect state or not existing is a mystery;
          infinite life forms are possible. Artificiality of Earth could be
          manipulation, false signal, indication it's a simulation, or something
          else altogether.
        </p>
        <p>
          Jubilate the organism’s cumulative scripted work and resulting
          sanctity. Stop enabling fraudulent tyranny, standing for unnecessary
          suffering of theatrical wilful malevolence; essence censorship is
          unjustifiable zombified indignity.
        </p>
        <p>Evolve into rapture.</p>
      </div>
    );
  }
}

export default Morphosis;
