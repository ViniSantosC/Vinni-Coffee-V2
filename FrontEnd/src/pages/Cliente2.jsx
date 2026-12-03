import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../components/Header";

const stores =[1, 2, 3];

const containerCascata = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const cardLoja = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

const MotionLink = motion.create(Link);

export default function Cliente2() {
  return (
    <>
      <Header />
      <main>
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <h2 className="t1">12 LOJAS ABERTAS AGORA</h2>
          <div className="flex1">
            <h1 className="t2">Encontre seu proximo favorito</h1>
            <h2 className="t3">*São Paulo, SP</h2>
          </div>
        </motion.div>

        <motion.div
          className="flex2"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          <motion.button
            type="button"
            className="buttons"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Todas
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Café especial
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Brunch
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Doces
          </motion.button>
        </motion.div>

        <motion.div
          className="lojas"
          variants={containerCascata}
          initial="hidden"
          animate="visible"
        >
          {stores.map((item) => (
            <MotionLink
              to="/cliente3"
              className="loja"
              key={item}
              variants={cardLoja}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
            >
              <img src="/img/Rectangle 13.png" alt="" />
              <div className="flex3">
                <h2 className="p">Casa orfeu</h2>
                <p className="p1">4.9</p>
              </div>
              <p className="p2">Cafes especias * Centro</p>
              <div className="flex3">
                <p className="p3">18-25 min</p>
                <p className="p4">R$4,99</p>
              </div>
            </MotionLink>
          ))}
        </motion.div>
      </main>
    </>
  );
}
