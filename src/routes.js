import React from "react";
import { HashRouter, Switch, Route } from "react-router-dom";
import Home from "./Components/Home"; 
import Morphosis from "./Components/Morphosis"; 
import history from "./history";


function App() {
  return (
    <HashRouter history={history}>
      <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/morphosis" component={Morphosis} />
      </Switch>
    </HashRouter>
  );
}

export default App;