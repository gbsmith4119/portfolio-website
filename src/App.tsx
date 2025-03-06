import { Routes, Route } from "react-router-dom";

import "./App.css";
import Header from "@/components/Header";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import Join from "@/pages/Join";
import Show from "@/pages/Show";
import Studio from "@/pages/Studio";
import Art from "@/pages/Art";
function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Header slideIn={true} />
            <Home />
          </>
        }
      />
      <Route
        path="/join"
        element={
          <>
            <Header />
            <Join />
          </>
        }
      />
      <Route
        path="/show"
        element={
          <>
            <Header />
            <Show />
          </>
        }
      />
      <Route
        path="/studio"
        element={
          <>
            <Header />
            <Studio />
          </>
        }
      />
      <Route
        path="/art"
        element={
          <>
            <Header />
            <Art />
          </>
        }
      />
      <Route
        path="*"
        element={
          <>
            <Header />
            <NotFound />
          </>
        }
      />
    </Routes>
  );
}

export default App;
