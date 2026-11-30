import { useEffect } from "react";
import { Route, Routes, useLocation, Outlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./pages/Home";
import Cliente1 from "./pages/Cliente1";
import Cliente2 from "./pages/Cliente2";
import Cliente3 from "./pages/Cliente3";
import Cliente4 from "./pages/Cliente4";
import Cliente5 from "./pages/Cliente5";
import Cliente6 from "./pages/Cliente6";

const styles = {
  "/": "style.css",
  "/cliente1": "cliente1.css",
  "/cliente2": "cliente2.css",
  "/cliente3": "cliente3.css",
  "/cliente4": "cliente4.css",
  "/cliente5": "cliente5.css",
  "/cliente6": "cliente6.css",
};

// Ativa apenas o CSS da rota atual e desativa todos os outros instantaneamente
function switchStyle(pathname) {
  const targetFile = styles[pathname] || styles["/"];
  document.querySelectorAll("link[data-route-css]").forEach((link) => {
    link.disabled = link.dataset.routeCss !== targetFile;
  });
}

function AnimatedLayout() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      style={{ width: "100%" }}
    >
      <Outlet />
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  // Pré-carrega todos os CSS uma única vez ao abrir o projeto
  useEffect(() => {
    const uniqueFiles = [...new Set(Object.values(styles))];

    uniqueFiles.forEach((file) => {
      if (!document.querySelector(`link[data-route-css="${file}"]`)) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = `/styles/${file}`;
        link.dataset.routeCss = file;
        // Só deixa ativo o CSS da página inicial
        link.disabled = file !== (styles[location.pathname] || styles["/"]);
        document.head.appendChild(link);
      }
    });

    switchStyle(location.pathname);
  }, []);

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => switchStyle(location.pathname)}
    >
      <Routes location={location} key={location.pathname}>
        <Route element={<AnimatedLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/cliente1" element={<Cliente1 />} />
          <Route path="/cliente2" element={<Cliente2 />} />
          <Route path="/cliente3" element={<Cliente3 />} />
          <Route path="/cliente4" element={<Cliente4 />} />
          <Route path="/cliente5" element={<Cliente5 />} />
          <Route path="/cliente6" element={<Cliente6 />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
