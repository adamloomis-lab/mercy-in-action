import { Route, Switch } from "wouter";
import Layout from "./components/Layout";
import CookieBanner from "./components/CookieBanner";
import Home from "./pages/Home";
import About from "./pages/About";
import KenyaMCDC from "./pages/KenyaMCDC";
import KenyaMaasai from "./pages/KenyaMaasai";
import GlobalOutreach from "./pages/GlobalOutreach";
import Give from "./pages/Give";
import SponsorChild from "./pages/SponsorChild";
import Contact from "./pages/Contact";
import Faith from "./pages/Faith";
import Gospel from "./pages/Gospel";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Accessibility from "./pages/Accessibility";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/kenya-mcdc" component={KenyaMCDC} />
        <Route path="/kenya-maasai" component={KenyaMaasai} />
        <Route path="/global-outreach" component={GlobalOutreach} />
        <Route path="/give" component={Give} />
        <Route path="/sponsor-a-child" component={SponsorChild} />
        <Route path="/contact" component={Contact} />
        <Route path="/faith" component={Faith} />
        <Route path="/gospel" component={Gospel} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/accessibility" component={Accessibility} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
    <CookieBanner />
    </>
  );
}
