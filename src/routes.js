import React from "react";
import { Router, Switch, Route } from "react-router-dom";
import Home from "./Components/Home"; 
import Morphosis from "./Components/Morphosis"; 
import Simulation from "./Components/Simulation";
import history from "./history";


function App() {
  return (
    <Router history={history}>
      <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/morphosis" component={Morphosis} />
        <Route exact path="/simulation" component={Simulation} />
      </Switch>
    </Router>
  );
}

export default App;