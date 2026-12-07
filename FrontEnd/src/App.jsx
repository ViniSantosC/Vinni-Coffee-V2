import { useEffect } from "react";
import { Route, Routes, useLocation, Outlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./pages/Home";
import Termos from "./pages/Termos";
import Cadastro from "./pages/Cadastro";
import Cliente1 from "./pages/Cliente1";
import Cliente2 from "./pages/Cliente2";
import Cliente3 from "./pages/Cliente3";
import Cliente4 from "./pages/Cliente4";
import Cliente5 from "./pages/Cliente5";
import Cliente6 from "./pages/Cliente6";
import Cliente7 from "./pages/Cliente7";
import Login from "./pages/Login";
import Loja1 from "./pages/Loja1";
import Loja2 from "./pages/Loja2";
import Loja3 from "./pages/Loja3";
import Loja4 from "./pages/Loja4";
import RotaPrivada from "./components/rotaPrivada";

const styles = {
  "/": "style.css",
  "/termos": "termos.css",
  "/cadastro": "cadastro.css",
  "/cliente1": "cliente1.css",
  "/cliente2": "cliente2.css",
  "/cliente3": "cliente3.css",
  "/cliente4": "cliente4.css",
  "/cliente5": "cliente5.css",
  "/cliente6": "cliente6.css",
  "/cliente7": "cliente7.css",
  "/login": "login.css",
  "/loja1": "loja1.css",
  "/loja2": "loja2.css",
  "/loja3": "loja3.css",
  "/loja4": "loja4.css",
};

let currentRequestId = 0;

function switchStyle(pathname) {
  const cleanPath = pathname.toLowerCase().replace(/\/$/, "") || "/";
  const targetFile = styles[cleanPath] || "style.css";

  const allActive = Array.from(
    document.querySelectorAll("link[data-route-css]"),
  );
  if (allActive.length === 1 && allActive[0].dataset.routeCss === targetFile) {
    return;
  }

  const requestId = ++currentRequestId;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `/styles/${targetFile}`;
  link.dataset.routeCss = targetFile;

  const cleanupOldLinks = () => {
    if (requestId !== currentRequestId) {
      link.remove();
      return;
    }

    document.querySelectorAll("link[data-route-css]").forEach((el) => {
      if (el !== link) el.remove();
    });
  };

  link.onload = cleanupOldLinks;
  link.onerror = cleanupOldLinks;

  document.head.appendChild(link);
}

function preloadAllStyles() {
  Object.values(styles).forEach((file) => {
    const existingPreload = document.querySelector(
      `link[rel="preload"][href="/styles/${file}"]`,
    );
    if (!existingPreload) {
      const preload = document.createElement("link");
      preload.rel = "preload";
      preload.as = "style";
      preload.href = `/styles/${file}`;
      document.head.appendChild(preload);
    }
  });
}

function AnimatedLayout() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{ width: "100%" }}
    >
      <Outlet />
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    preloadAllStyles();
  }, []);

  useEffect(() => {
    switchStyle(location.pathname);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<AnimatedLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/termos" element={<Termos />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/cliente1"
            element={
              <RotaPrivada>
                <Cliente1 />
              </RotaPrivada>
            }
          />
          <Route path="/cliente2" element={
              <RotaPrivada>
                <Cliente2 />
              </RotaPrivada>
            }
          />
          <Route path="/cliente3" element={
              <RotaPrivada>
                <Cliente3 />
              </RotaPrivada>
            }
          />
          <Route path="/cliente4" element={
              <RotaPrivada>
                <Cliente4 />
              </RotaPrivada>
            }
          />
          <Route path="/cliente5" element={
              <RotaPrivada>
                <Cliente5 />
              </RotaPrivada>
            }
          />
          <Route path="/cliente6" element={
              <RotaPrivada>
                <Cliente6 />
              </RotaPrivada>
            }
          />
          <Route path="/cliente7" element={
              <RotaPrivada>
                <Cliente7 />
              </RotaPrivada>
            }
          />
          <Route
            path="/loja1"
            element={
              <RotaPrivada tipoPermitido="loja">
                <Loja1 />
              </RotaPrivada>
            }
          />
          <Route
            path="/loja2"
            element={
              <RotaPrivada tipoPermitido="loja">
                <Loja2 />
              </RotaPrivada>
            }
          />
          <Route
            path="/loja3"
            element={
              <RotaPrivada tipoPermitido="loja">
                <Loja3 />
              </RotaPrivada>
            }
          />
          <Route
            path="/loja4"
            element={
              <RotaPrivada tipoPermitido="loja">
                <Loja4 />
              </RotaPrivada>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
