import React from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import LoginPanel from "./Login/Login";
import Register from "./Register/Register";
import Dealers from "./Dealers/Dealers";
import Dealer from "./Dealer/Dealer";
import PostReview from "./PostReview/PostReview";
import Header from "./Header/Header";

function App() {
    return (
        <Router>
            <div>
                <Switch>
                    <Route exact path="/" component={Dealers} />
                    <Route path="/login" component={LoginPanel} />
                    <Route path="/register" component={Register} />
                    <Route path="/dealers" component={Dealers} />
                    <Route path="/dealer/:id" component={Dealer} />
                    <Route path="/postreview/:id" component={PostReview} />
                </Switch>
            </div>
        </Router>
    );
}

export default App;
