import { useEffect } from "react";
import { Route, Routes, useLocation, Outlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Cliente1 from "./pages/Cliente1";
import Cliente2 from "./pages/Cliente2";
import Cliente3 from "./pages/Cliente3";
import Cliente4 from "./pages/Cliente4";
import Cliente5 from "./pages/Cliente5";
import Cliente6 from "./pages/Cliente6";
import Cliente7 from "./pages/Cliente7";
import Loja1 from "./pages/Loja1";

const styles = {
  "/": "style.css",
  "/login": "login.css",
  "/cliente1": "cliente1.css",
  "/cliente2": "cliente2.css",
  "/cliente3": "cliente3.css",
  "/cliente4": "cliente4.css",
  "/cliente5": "cliente5.css",
  "/cliente6": "cliente6.css",
  "/cliente7": "cliente7.css",
  "/loja1": "loja1.css",
};

// Controle para evitar que um clique antigo sobrescreva um clique mais recente
let currentRequestId = 0;

function switchStyle(pathname) {
  const cleanPath = pathname.toLowerCase().replace(/\/$/, "") || "/";
  const targetFile = styles[cleanPath] || "style.css";

  // Se o CSS correto já estiver ativo e for o único, não faz nada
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
    // Se o usuário já clicou em outra rota depois desta, descarta este link
    if (requestId !== currentRequestId) {
      link.remove();
      return;
    }

    // Remove todos os outros links, mantendo apenas o atual
    document.querySelectorAll("link[data-route-css]").forEach((el) => {
      if (el !== link) el.remove();
    });
  };

  link.onload = cleanupOldLinks;
  link.onerror = cleanupOldLinks;

  document.head.appendChild(link);
}

// Pré-carrega todos os CSS em segundo plano para ficarem instantâneos no cache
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
    switchStyle(window.location.pathname);
    preloadAllStyles();
  }, []);

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => switchStyle(location.pathname)}
    >
      <Routes location={location} key={location.pathname}>
        <Route element={<AnimatedLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cliente1" element={<Cliente1 />} />
          <Route path="/cliente2" element={<Cliente2 />} />
          <Route path="/cliente3" element={<Cliente3 />} />
          <Route path="/cliente4" element={<Cliente4 />} />
          <Route path="/cliente5" element={<Cliente5 />} />
          <Route path="/cliente6" element={<Cliente6 />} />
          <Route path="/cliente7" element={<Cliente7 />} />
          <Route path="/loja1" element={<Loja1 />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
