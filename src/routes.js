import React from "react";
import { Router, Switch, Route } from "react-router-dom";
import Home from "./Components/Home";
import history from "./history";
import Morphosis from "./Components/Morphosis";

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
