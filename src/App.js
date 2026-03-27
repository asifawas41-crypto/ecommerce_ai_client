import React, { useState } from "react";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Landing from "./pages/Landing";
import Cart from "./pages/Cart";
import Categories from "./pages/Categories";
import Shop from "./pages/Shop";
import Payment from "./pages/Payment";

function App() {
  const [page, setPage] = useState("signup");

  return (
    <>
      {page === "signup" && <Signup goToLogin={() => setPage("login")} />}
      {page === "login" && <Login goToSignup={() => setPage("signup")} goToHome={() => setPage("home")} />}
      {page === "home" && <Landing goToCart={() => setPage("cart")} goToCategories={() => setPage("categories")} goToShop={() => setPage("shop")} goToPayment={() => setPage("payment")} />}
      {page === "cart" && <Cart goToHome={() => setPage("home")} />}
      {page === "categories" && <Categories goToHome={() => setPage("home")} />}
      {page === "shop" && <Shop goToHome={() => setPage("home")} />}
      {page === "payment" && <Payment goToHome={() => setPage("home")} />}
    </>
  );
}

export default App;