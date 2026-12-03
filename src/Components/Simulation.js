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
        <p className="simulation-intro">
          A speculative philosophical narrative exploring mathematics,
          consciousness, language and the simulation hypothesis.
          These interpretations are creative conjectures, not established facts.
        </p>
      </header>

      <section>
        <h2>Narrative</h2>
        <p>
          Imagine a world in which life discovers the mathematics underlying its
          existence and learns to alter its own physical constraints. A fictional
          narrative of creation, individuality, power and responsibility asks
          what such a discovery would mean for the future of life.
        </p>
        <p>
          Would a civilization capable of changing its own conditions choose to
          perpetuate suffering, or to cultivate freedom, compassion and
          flourishing?
        </p>
      </section>

      <section>
        <h2>Culture</h2>
        <p>Everything can be broken down in numerous ways. The following are examples of creative wordplay:</p>
        <ul className="simulation-lines">
          <li>Ear th; wat er; moo n; st ar rats</li>
          <li>MT WTF SS: mo n day, t u e s day, w ed nes day, th urs day, fri day, sat ur day, sun day</li>
          <li>Fam ily; fr i end; st rang er</li>
          <li>Sp or t; sock er; muse ick; boo k</li>
          <li>K L I’m</li>
        </ul>
      </section>

      <section>
        <h2>Hi story</h2>
        <p>Historical subjects for reflection include:</p>
        <ul>
          <li>Human evolution and our relationship with other primates.</li>
          <li>The Industrial Revolution and technological progress.</li>
          <li>The formation of modern China, its economic development and the Great Leap Forward famine.</li>
          <li>The Second World War, the Holocaust and the use of nuclear weapons.</li>
          <li>The Vietnam War, the Watergate scandal and public trust.</li>
          <li>The September 11 attacks and their aftermath.</li>
          <li>The 2008 financial crisis, lending practices and institutions considered too big to fail.</li>
        </ul>
        <p>These events have documented historical causes; linguistic associations alone do not establish alternative explanations.</p>
      </section>

      <section>
        <h2>People</h2>
        <p>
          Fictional archetypes invite reflection on individuality, influence,
          rivalry and the ethical responsibility that accompanies power.
        </p>
      </section>

      <section>
        <h2>Places</h2>
        <p>Bots wa na; Ja pan; St. Lu cia; Eng land; C hi na; Fr ants.</p>
      </section>

      <section>
        <h2>Alphabet</h2>
        <p>Analyse meaning, shape, rank number, and flow through imaginative associations.</p>
        <p>
          A B C (👁) D (<em>fore</em>) E F G H I J K L M N O P Q R S T U V W X Y Z
        </p>
        <p>
          N (count = math); OP (overpowered); W X (treasure);
          Y Z (the end).
        </p>
      </section>

      <footer><Link to="/morphosis">Evolve into rapture.</Link></footer>
    </main>
  );
}

export default Simulation;
