import React from "react";
import { Router, Switch, Route } from "react-router-dom";
import Home from "./Components/Home";
import history from "./history";
import Simulation from "./Components/Simulation";
import Morphosis from "./Components/Morphosis";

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
