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
        JobPortal
      </h1>

      <p>
        Manage your job listings.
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