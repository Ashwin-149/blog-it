import React from "react";

import {
  Redirect,
  Route,
  Switch,
  BrowserRouter as Router,
} from "react-router-dom";

import List from "./components/Posts/List";
import routes from "./routes";

const App = () => (
  <Router>
    <Switch>
      <Route exact component={List} path={routes.home} />
      <Redirect exact from={routes.root} to={routes.home} />
    </Switch>
  </Router>
);

export default App;
