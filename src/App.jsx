import { useLocation } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Quiz from "./pages/Quiz.jsx";
import Results from "./pages/Results.jsx";
import Flashcards from "./pages/Flashcards.jsx";

function PageSwitch({ children }) {
  const { pathname } = useLocation();
  return (
    <div className="page-transition" key={pathname}>
      {children}
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              <PageSwitch>
                <Home />
              </PageSwitch>
            }
          />
          <Route
            path="/quiz/:topic"
            element={
              <PageSwitch>
                <Quiz />
              </PageSwitch>
            }
          />
          <Route
            path="/results"
            element={
              <PageSwitch>
                <Results />
              </PageSwitch>
            }
          />
          <Route
            path="/flashcards/:topic"
            element={
              <PageSwitch>
                <Flashcards />
              </PageSwitch>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
