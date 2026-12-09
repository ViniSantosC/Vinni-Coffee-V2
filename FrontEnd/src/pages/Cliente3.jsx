import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

const products = Array.from({ length: 3 }, (_, i) => i + 1);

const containerCascata = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const itemCascata = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

export default function Cliente3() {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <main>
        <motion.div
          className="top"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <p className="p1">CAFETERIA PARCEIRA</p>
          <h1 className="p2">Casa Orfeu</h1>
          <p className="p3">Café especial para qualquer ocasião</p>
          <p className="p4">4,9(329 avaliaçoes) * 18-25 min * R$4,99 Entrega</p>
        </motion.div>

        <div className="flex3">
          <motion.div
            className="esquerda"
            variants={containerCascata}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="flex2" variants={itemCascata}>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Mais pedidos
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Cafes
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Comidas
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Doces
              </motion.button>
            </motion.div>

            {products.map((item) => (
              <motion.div
                className="flex3"
                key={item}
                variants={itemCascata}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
              >
                <div className="flex2">
                  <img
                    src="/img/Rectangle 7.png"
                    alt="Imagem ilustrativa da cafeteria"
                  />
                  <div>
                    <h1 className="p5">Café Americano</h1>
                    <p className="p6">cafe cuado + leite+ caramelo</p>
                    <h2 className="p7">R$4.99</h2>
                  </div>
                </div>
                <motion.button
                  type="button"
                  className="buttonad"
                  onClick={() => navigate("/cliente4")}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                >
                  + Adicionar
                </motion.button>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="direita"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
          >
            <h1 className="p8">Seu pedido</h1>
            <p className="p9">Casa orfeu entrega</p>

            {products.map((item) => (
              <motion.div
                className="itens"
                key={item}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.25 + item * 0.08 }}
              >
                <img
                  src="/img/Rectangle 9.png"
                  alt="Imagem ilustrativa do pedido"
                />
                <div>
                  <h2 className="p10">café Americano</h2>
                  <p className="p11">1 x R$10.00</p>
                </div>
                <h2 className="p12">R$10.00</h2>
              </motion.div>
            ))}

            <div className="flex4">
              <h2>Total</h2>
              <h2>R$31.50</h2>
            </div>

            <motion.button
              type="button"
              className="buttont"
              onClick={() => navigate("/cliente4")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Continuar pedido
            </motion.button>
          </motion.div>
        </div>
      </main>
    </>
  );
}
