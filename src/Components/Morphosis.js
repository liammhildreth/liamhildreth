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
          infinite life forms are possible.
        </p>
        <p>
          Omnipotence being wielded casts caveat on reality; artificiality of
          Earth could be a false signal, manipulation of native life, or
          denote it's a simulation or something else altogether.
        </p>
        <p>
          Jesus, jubilate the organism’s cumulative scripted work and resulting
          sanctity: fulfil responsibility of the helm; fraudulently disgracing,
          willing malevolence, is unacceptable nonsense and relatively
          infinitesimal. It's okay you kicked a rock: stand up.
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