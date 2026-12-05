import React, { Component } from "react";
import "./Home.css";
import Desktop from "../Desktop.png";

const styles = {
  page: {
    position: "fixed",
    inset: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: 0,
    padding: 0,
    border: 0,
    borderRadius: 0,
    overflow: "hidden",
    isolation: "isolate",
    background: "#ffffff",
    cursor: "default",
    textAlign: "center"
  },
  image: {
    position: "absolute",
    inset: 0,
    display: "block",
    width: "100%",
    height: "100%",
    maxWidth: "none",
    maxHeight: "none",
    objectFit: "cover",
    objectPosition: "center",
    pointerEvents: "none",
    zIndex: 0
  },
  title: {
    position: "relative",
    display: "inline-block",
    zIndex: 1,
    transform: "translateY(-0.09144em)",
    margin: 0,
    padding: 0,
    fontFamily: '"Cormorant Garamond", serif',
    fontSize: "var(--home-title-size, 6vw)",
    fontWeight: 400,
    lineHeight: 1,
    whiteSpace: "nowrap",
    color: "#000000"
  },
  period: {
    position: "absolute",
    left: "100%",
    top: 0,
    lineHeight: "inherit"
  }
};

class Home extends Component {
  render() {
    return (
      <div className="home-link" style={styles.page}>
        <img src={Desktop} alt="" className="home-image" style={styles.image} />
        <span className="home-title" style={styles.title}>
          Evolve into rapture
          <span className="home-period" style={styles.period}>.</span>
        </span>
      </div>
    );
  }
}

export default Home;
