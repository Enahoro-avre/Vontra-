import { Route, Switch, Router as WouterRouter, Redirect } from "wouter";
import { Landing } from "./pages/Landing";
import { Waitlist } from "./pages/Waitlist";
import { HowItWorks } from "./pages/HowItWorks";
import { About } from "./pages/About";
import { BuildTrackRecord } from "./pages/BuildTrackRecord";

export default function App() {
  return (
    <WouterRouter>
      <Switch>
        <Route path="/" component={Landing} />
        <Route path="/waitlist" component={Waitlist} />
        {/* Keep old inbound links working, but send them to the waitlist. */}
        <Route path="/signup"><Redirect to="/waitlist" /></Route>
        <Route path="/get-started"><Redirect to="/waitlist" /></Route>
        <Route path="/how-it-works" component={HowItWorks} />
        <Route path="/about" component={About} />
        <Route path="/build-track-record" component={BuildTrackRecord} />
        <Route><Redirect to="/" /></Route>
      </Switch>
    </WouterRouter>
  );
}
