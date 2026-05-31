import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import Index from "./pages/index";
import CategoryPage from "./pages/category";
import ProductPage from "./pages/product";
import OffersPage from "./pages/offers";
import CartPage from "./pages/cart";
import CheckoutPage from "./pages/checkout";
import WishlistPage from "./pages/wishlist";
import AccountPage from "./pages/account";
import ContactPage from "./pages/contact";
import { LoginPage, RegisterPage } from "./pages/auth";
import Placeholder from "./pages/placeholder";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    // Smoothly bring the new page's content into focus on every route change.
    const anchor = document.querySelector<HTMLElement>("[data-scroll-anchor]");
    const top = anchor ? anchor.getBoundingClientRect().top + window.scrollY - 80 : 0;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, [location]);
  return null;
}

function App() {
  return (
    <Provider>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/category/:key" component={CategoryPage} />
        <Route path="/product/:idOrSlug" component={ProductPage} />
        <Route path="/offers" component={OffersPage} />
        <Route path="/cart" component={CartPage} />
        <Route path="/checkout" component={CheckoutPage} />
        <Route path="/wishlist" component={WishlistPage} />
        <Route path="/account" component={AccountPage} />
        <Route path="/login" component={LoginPage} />
        <Route path="/register" component={RegisterPage} />
        <Route path="/contact" component={ContactPage} />
        <Route component={() => <Placeholder title="404" />} />
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
