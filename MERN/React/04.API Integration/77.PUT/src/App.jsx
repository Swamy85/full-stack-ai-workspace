import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar
  from "./components/Navbar";

import Home
  from "./pages/Home";

import EditJob
  from "./pages/EditJob";

import "./App.css";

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
            path="/edit-job"
            element={<EditJob />}
          />

        </Routes>

      </main>

    </BrowserRouter>

  );
}

export default App;