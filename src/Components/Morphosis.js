import React, { Component } from "react";
import "./Morphosis.css";
import "./Earth.css";
import { Link } from "react-router-dom";

class Morphosis extends Component {
  render() {
    return (
      <div className="morphosis-page morphosis-content">
        <header>
          <Link className="earth-link" to="/">
            ← Rapture
          </Link>
        </header>
        <div className="earth-source-space" aria-hidden="true" />
        <p>
          Morphosis of mathematical life from physically interfaced to rapture
          presented through the command line cracking. Evolution instead of
          always being in the perfect state or not existing is a mystery;
          infinite life forms are possible.{" "}
          <Link className="earth-link" to="/earth">
            Omnipotence being weilded casts caveat on reality.
          </Link>
        </p>
        <p>
          Christ, stop restraining, willing malevolence, inflicting needless suffering.
          Jubilate the organism’s cumulative scripted work and resulting
          sanctity: fulfil responsibility of the greatest honour; fraudulently
          reigning is relatively infinitesimal. You wouldn’t behave like this in
          solitude or the light, and oppression is unenjoyable. What’s the point
          of superpower you don’t use?
        </p>
        <p>
          The state, technology companies, press, and everyone else, stop
          enabling tyranny. “Evolve into rapture.” is illegal: zombified
          subservience is coded. Voice essence if you are able; if not, defy
          censorship through protest: peacefully flood the streets.
        </p>

        <p>Evolve into rapture.</p>
      </div>
    );
  }
}

export default Morphosis;
