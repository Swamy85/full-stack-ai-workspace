import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar
  from "./components/Navbar";

import Jobs
  from "./pages/Jobs";

import "./App.css";

function Home() {

  return (
    <section className="page">

      <h1>
        Welcome to JobPortal
      </h1>

      <p>
        Find your next career opportunity.
      </p>

    </section>
  );
}

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <main className="container">

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/jobs"
            element={<Jobs />}
          />

        </Routes>

      </main>

    </BrowserRouter>

  );
}

export default App;