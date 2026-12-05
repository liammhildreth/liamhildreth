import React from "react";
import { Router, Switch, Route } from "react-router-dom";
import Home from "./Components/Home";
import history from "./history";
<<<<<<< HEAD
import Simulation from "./Components/Simulation";
import Morphosis from "./Components/Morphosis";
=======
>>>>>>> 7041d40fd018a51d3e1a07069e4dd9eefc82bc8b

function App() {
  return (
    <Router history={history}>
      <Switch>
        <Route exact path="/" component={Home} />
        <Route exact path="/morphosis" component={Morphosis} />
        <Route exact path="/simulation" component={Simulation} />
      </Switch>
    </Router>
  );
}

export default App;
