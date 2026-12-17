import React from "react";
import { Router, Switch, Route } from "react-router-dom";
import Home from "./Components/Home";
import Morphosis from "./Components/Morphosis";
import history from "./history";

function App() {
  return (
    <Router history={history}>
      <Switch>
        <Route exact path="/" component={Home} />
        <Route exact path="/morphosis" component={Morphosis} />
      </Switch>
    </Router>
  );
}

export default App;
