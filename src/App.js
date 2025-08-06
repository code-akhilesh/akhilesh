// App.js
import React, { useState, useEffect, createContext, useContext } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ContactForm from "./components/ContactForm";
import Status from "./components/Status";
import Footer from "./components/Footer";
import PixelLoader from "./components/PixelLoader";

import "./App.css";

// Create loader context
const LoaderContext = createContext(null);
export function useLoader() {
  return useContext(LoaderContext);
}

function AppWrapper() {
  const location = useLocation();
  const hideFooterRoutes = ["/about"];
  const shouldShowFooter = !hideFooterRoutes.includes(location.pathname);

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/status" element={<Status />} />
        </Routes>
      </div>
      {shouldShowFooter && <Footer />}
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [routeLoading, setRouteLoading] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <LoaderContext.Provider value={{ routeLoading, setRouteLoading }}>
      <Router>
        {loading || routeLoading ? (
          <PixelLoader
            onFinish={() => {
              if (loading) setLoading(false);
              else setRouteLoading(false);
            }}
          />
        ) : (
          <AppWrapper />
        )}
      </Router>
    </LoaderContext.Provider>
  );
}

export default App;
