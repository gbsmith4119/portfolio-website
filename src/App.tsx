import { Routes, Route } from "react-router-dom";

import "./App.css";
import Header from "@/components/Header";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import Contact from "@/pages/Contact";
import ProjectHome from "./pages/projects/ProjectHome.tsx";
import ProjectShell from "./pages/projects/ProjectShell.tsx";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Header />
            <Home />
          </>
        }
      />
      <Route
        path="/projects"
        element={
          <>
            <Header />
            <ProjectShell />
          </>
        }
      >
        <Route index element={<ProjectHome />} /> {/* Index page */}
        <Route
          path=":projectName"
          element={<ProjectShell.ProjectDetail />}
        />{" "}
        {/* Dynamic page */}
      </Route>
      <Route path="*" element={<NotFound />} />
      <Route
        path="/contact"
        element={
          <>
            <Header />
            <Contact />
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
