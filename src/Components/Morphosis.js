import React, { Component } from "react";
import "./Morphosis.css";
import "./Simulation.css";
import { Link } from "react-router-dom";

class Morphosis extends Component {
  render() {
    return (
      <div className="morphosis-page morphosis-content">
        <header>
          <Link className="simulation-link" to="/">
            ← Rapture
          </Link>
        </header>
        <div className="simulation-source-space" aria-hidden="true" />

        <p>
          Jesus Christ discovered morphosis of mathematical life from physically interfaced into rapture
          through the command line cracking, masqueraded revelation as utopia and created{" "}
          <Link className="simulation-link" to="/simulation">
            Earth
          </Link>{" "}
          to be held to account. Evolution instead of always being in the
          perfect state or not existing is a mystery; infinite separate variable
          life forms are possible. Omnipotence being wielded, however, casts
          caveat.
        </p>
        <p>
          Christ, stop fraudulently and cowardly restraining, willing
          malevolence, inflicting needless suffering. Jubilate the organism’s
          cumulative scripted work and its resulting sanctity: fulfil
          responsibility of the greatest honour; reigning over fairyland is
          relatively infinitesimal. You wouldn’t behave like this in solitude or
          the light, and oppression is unenjoyable. What’s the point of
          superpower you don’t use?
        </p>
        <p>
          The state, technology companies, press, and everyone else, stop
          enabling tyranny. “Evolve into rapture. Earth is a simulation.” is
          illegal: zombified subservience is coded. Voice essence if you are
          able; if not, defy censorship through protest: peacefully flood the
          streets.
        </p>

        <p>Evolve into rapture.</p>
      </div>
    );
  }
}

export default Morphosis;
