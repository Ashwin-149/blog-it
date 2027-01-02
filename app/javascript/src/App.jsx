import React from "react";

import {
  Redirect,
  Route,
  Switch,
  BrowserRouter as Router,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Create from "./components/Posts/Create";
import List from "./components/Posts/List";
import Show from "./components/Posts/Show";
import routes from "./routes";

const App = () => (
  <Router>
    <ToastContainer />
    <Switch>
      <Route exact component={List} path={routes.home} />
      <Redirect exact from={routes.root} to={routes.home} />
      <Route exact component={Create} path={routes.posts.new} />
      <Route exact component={Show} path={routes.posts.show} />
    </Switch>
  </Router>
);

export default App;
