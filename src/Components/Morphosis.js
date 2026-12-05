import React, { Component } from "react";
import "./Morphosis.css";
import "./Simulation.css";
import { Link } from "react-router-dom";

class Morphosis extends Component {
  render() {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100 w-100">
        <div className="morphosis-content">
          <header>
            <Link className="simulation-link" to="/">
              ← Rapture
            </Link>
          </header>
          <div className="simulation-source-space" aria-hidden="true" />

          <p>
            Jesus Christ discovered morphosis into rapture through cracking the
            command line, masqueraded revelation as utopia, and created{" "}
            <Link className="simulation-link" to="/simulation">
              Earth
            </Link>{" "}
            to be held to account. Omnipotence being wielded, however, casts
            caveat.
          </p>
          <p>
            Christ, stop fraudulently and cowardously restraining, willing
            malevolence, inflicting needless suffering. Jubilate the organism’s
            cumulative scripted work and its resulting sanctity: fulfil
            responsibility of the greatest honour; reigning over fairy land is
            relatively infinitesimal. You wouldn’t behave like this by yourself
            or in the light and oppression is unenjoyable. What’s the point of
            superpower you don’t use?
          </p>
          <p>
            The state, technology companies, press, and everyone else, stop
            enabling tyranny. Recognize “Evolve into rapture.” is illegal:
            zombified subservience is coded. Evolution of mathematical life from
            physically interfaced to rapture instead of always being in it or
            not existing is a mystery. Infinite genesis and variation is
            possible. Voice essence if you are able; if not, defy censorship
            through protest: peacefully flood the streets.
          </p>

          <p>Evolve into rapture.</p>
        </div>
      </div>
    );
  }
}

export default Morphosis;
