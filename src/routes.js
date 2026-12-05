import React from "react";
import { Router, Switch, Route } from "react-router-dom";
import Home from "./Components/Home"; 
import history from "./history";


function App() {
  return (
    <Router history={history}>
      <Switch>
        <Route exact path="/" component={Home} />
      </Switch>
    </Router>
  );
}

export default App;