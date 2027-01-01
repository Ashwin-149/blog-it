import React from "react";

import Create from "components/Posts/Create";
import {
  Redirect,
  Route,
  Switch,
  BrowserRouter as Router,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";

import List from "./components/Posts/List";
import routes from "./routes";

const App = () => (
  <Router>
    <ToastContainer />
    <Switch>
      <Route exact component={List} path={routes.home} />
      <Redirect exact from={routes.root} to={routes.home} />
      <Route exact component={Create} path={routes.new_post} />
    </Switch>
  </Router>
);

export default App;
