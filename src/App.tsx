import { Routes, Route } from "react-router-dom";

import "./App.css";
import Layout from "@/components/Layout";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home/Home";
import Show from "@/pages/Show/Show";
import Studio from "@/pages/Studio/Studio";
import Join from "@/pages/Join/Join";
import Art from "@/pages/Art/Art";
import Test from "./pages/Text";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/show"
        element={
          <Layout>
            <Show />
          </Layout>
        }
      />
      <Route
        path="/studio"
        element={
          <Layout>
            <Studio />
          </Layout>
        }
      />
      <Route
        path="/join"
        element={
          <Layout>
            <Join />
          </Layout>
        }
      />
      <Route
        path="/art"
        element={
          <Layout>
            <Art />
          </Layout>
        }
      />
      <Route
        path="/test"
        element={
          <Layout>
            <Test />
          </Layout>
        }
      />
      <Route
        path="*"
        element={
          <Layout>
            <NotFound />
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;
