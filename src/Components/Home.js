import React, { Component } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import Desktop from "../Desktop.png";
import Mobile from "../Mobile.png";

class Home extends Component {
  canvas = React.createRef();

  componentDidMount() {
    this.image = new Image();
    this.image.onload = this.draw;
    this.image.src = Mobile;

    this.observer = new ResizeObserver(this.draw);
    this.observer.observe(this.canvas.current);
  }

  componentWillUnmount() {
    this.observer.disconnect();
    this.image.onload = null;
  }

draw = () => {
  const canvas = this.canvas.current;

  if (!canvas || !this.image?.naturalWidth) return;

  const { width, height } = canvas.getBoundingClientRect();

  if (!width || !height) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);

  const ctx = canvas.getContext("2d");

  const W = canvas.width;
  const H = canvas.height;
  const iw = this.image.naturalWidth;
  const ih = this.image.naturalHeight;

  const scale = W / iw;
  const scaledHeight = ih * scale;

  // No stretching needed.
  if (H <= scaledHeight) {
    ctx.drawImage(
      this.image,
      0, (H - scaledHeight) / 2,
      W, scaledHeight
    );
    return;
  }

  // Cache the original image pixels.
  if (!this.sourcePixels) {
    const source = document.createElement("canvas");
    source.width = iw;
    source.height = ih;

    const sourceCtx = source.getContext("2d");
    sourceCtx.drawImage(this.image, 0, 0);

    this.sourcePixels = sourceCtx.getImageData(
      0, 0, iw, ih
    ).data;
  }

  const src = this.sourcePixels;
  const output = ctx.createImageData(W, H);
  const dst = output.data;

  const cx = W / 2;
  const cy = H / 2;

  const sourceHalfHeight = scaledHeight / 2;

  // Preserve the central composition.
  const preserve = 0.4;

  for (let y = 0; y < H; y++) {
    const dy = y + 0.5 - cy;
    const ay = Math.abs(dy);

    for (let x = 0; x < W; x++) {
      const dx = x + 0.5 - cx;
      const ax = Math.abs(dx);

      // Distance to each boundary along the same ray.
      const sourceEdge = Math.min(
        cx / ax,
        sourceHalfHeight / ay
      );

      const targetEdge = Math.min(
        cx / ax,
        cy / ay
      );

      const innerEdge = Math.min(
        cx * 0.98 / ax,
        sourceHalfHeight * preserve / ay
      );

      let factor = 1;

      const extra = targetEdge - sourceEdge;

      // Progressive radial deformation.
      if (innerEdge < 1 && extra > 0.000001) {
        const length = sourceEdge - innerEdge;
        const distance = 1 - innerEdge;

        const u =
          (2 * distance) /
          (
            length +
            Math.sqrt(
              length * length + 4 * extra * distance
            )
          );

        factor = innerEdge + length * u;
      }

      // Scale both axes equally along the ray.
      const sx = Math.max(
        0,
        Math.min(iw - 1, iw / 2 + dx * factor / scale - 0.5)
      );

      const sy = Math.max(
        0,
        Math.min(ih - 1, ih / 2 + dy * factor / scale - 0.5)
      );

      // Bilinear interpolation for smooth rendering.
      const x0 = Math.floor(sx);
      const y0 = Math.floor(sy);
      const x1 = Math.min(x0 + 1, iw - 1);
      const y1 = Math.min(y0 + 1, ih - 1);

      const fx = sx - x0;
      const fy = sy - y0;

      const a = (y0 * iw + x0) * 4;
      const b = (y0 * iw + x1) * 4;
      const c = (y1 * iw + x0) * 4;
      const d = (y1 * iw + x1) * 4;

      const index = (y * W + x) * 4;

      for (let k = 0; k < 4; k++) {
        dst[index + k] =
          src[a + k] * (1 - fx) * (1 - fy) +
          src[b + k] * fx * (1 - fy) +
          src[c + k] * (1 - fx) * fy +
          src[d + k] * fx * fy;
      }
    }
  }

  ctx.putImageData(output, 0, 0);
};

  render() {
    return (
      <Link
        to="/morphosis"
        className="home-link"
        aria-label="Evolve into rapture."
      >
        <picture className="home-desktop">
          <source
            media="(orientation: portrait)"
            srcSet={Mobile}
          />
          <img
            src={Desktop}
            alt="Evolve into rapture."
            className="home-image"
          />
        </picture>

        <canvas
          ref={this.canvas}
          className="home-mobile"
          aria-hidden="true"
        />
      </Link>
    );
  }
}

export default Home;