import React from "react";
import { Link } from "react-router-dom";
import "./Morphosis.css";
import "./Simulation.css";

function Simulation() {
  return (
    <main className="simulation-page morphosis-content">
      <header>
        <Link className="simulation-back" to="/morphosis">← Morphosis</Link>
        <h1>Our simulation.</h1>
        <p className="simulation-intro">Speculative narrative and wordplay.</p>
      </header>
      <article className="simulation-source">
        <h2><u>{"Narrative"}</u></h2>
        <p>{"Paragraph 1."}</p>
        <p>{"Paragraph 2."}</p>
        <p>{"Paragraph 3."}</p>
        <p>{"Paragraph 4."}</p>
        {/* Embedded source image: not yet available as a local asset. */}
        <h2><u>{"Culture"}</u></h2>
        <p>{"C hr i st use d AI T.O. cree 8 u s: eve ry thin g ca n be bro ken d ow n i n nu me ro us wa y s."}</p>
        <p>{"Ear th; wat er; moo n; st ar rats"}</p>
        <p>{"MT WTF SS: mo n day, t u e s day, w ed nes day, th urs day, fri day, sat ur day, sun day"}</p>
        <p>{"Fam ily; fr i end; st rang er"}</p>
        <p>{"Sp or t; sock er; muse ick; boo k"}</p>
        <p>{"K L I’m"}</p>
        <div className="simulation-source-space" aria-hidden="true" />
        <h2><u>{"Hi story"}</u></h2>
        <ul className="simulation-source-list">
          <li>{"Evolution from ape; c ape. Save ha ram bae."}</li>
          <li>{"The holy spirit cracked the command line of Earth in the tail end of the Industrial Revolution, playing in tandem with Jesus since."}</li>
          <li>{"Mao’Z dong forming modern China: totalitarian and prosperous, raping innumerably and starving 30 million people along the way. "}<em>{"Soft kitty, warm kitty, little ball of fur; happy kitty, sleepy kitty, pur pur pur."}</em></li>
          <li>{"Church ill overpowering Hit l er trying to purify the human race of J ews in WWII with "}<em>{"Truman "}</em>{"dropping nuke lear bombs after the assault on "}<strong>{"Pearl "}</strong>{"harbor."}</li>
          <li>{"US lying about winning in VI(F) extraterestial na m: water gate; guerilla warfare."}</li>
          <li>{"9 11: attempting to destroy former partner and rival, Eric and Marc, and calling for help—emergency number."}</li>
          <li>{"Boo H financial crisis: poor lending collapsed banks that were too big to fail."}</li>
        </ul>
        <h2><u>{"People"}</u></h2>
        <p>{"The car freshener mayor, trier of ll i on; Samuel Harris vs. Samuel Harris Alternative man; the preacher: I burnt my family; Fr Id? man; macaron and bhaloney; ping: poo tin, she gene; mark sugar mountain, barney, wall berg, ruff a lo, and cuban; "}<a href={"https://drive.google.com/open?id=1cNYmgOlSuqI0xzAzYPuPhw0F5LsfylSm"} target="_blank" rel="noreferrer">{"protector of the godlike battle councillor"}</a></p>
        <h2><u>{"Places"}</u></h2>
        <p>{"Bots wa na; Ja pan; St. Lu cia; Eng land; C hi na; Fr ants"}</p>
        <h2><u>{"Alphabet"}</u></h2>
        <p>{"Analyse meaning, shape, rank number, and flow"}</p>
        <p>{"A B C ("}<strong>{"👁"}</strong>{") D ("}<em>{"fore"}</em>{") E (still not sure why e is quit) F[uck] G (cool, benevolent, wealthy), H (superhuman fraud, eighth for infinity) I JK L (loser, myself)  M (who is like God) N (count=math) OP (overpowered), Q (Marc and Eric=P, representing ken and barbie: q=p) R(like a pirate, walk the plank) S (penis like a snake), T U V (time out; go to valhalla), W X (treasure=one organism worked unto morphosis into rapture), Y Z (the end)"}</p>
      </article>
      <footer><Link to="/morphosis">Evolve into rapture.</Link></footer>
    </main>
  );
}

export default Simulation;
