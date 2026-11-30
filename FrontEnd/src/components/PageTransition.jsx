import { motion } from "framer-motion";
import { Outlet } from "react-router-dom";

export function AnimatedLayout() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{ width: "100%" }}
    >
      <Outlet />
    </motion.div>
  );
}
