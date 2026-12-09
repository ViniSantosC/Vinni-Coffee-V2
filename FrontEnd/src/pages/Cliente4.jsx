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
      delayChildren: 0.12,
    },
  },
};

const itemCarrinho = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

export default function Cliente4() {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <main>
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <p className="p1">Vinni-Coffee* Entrega</p>
          <h1 className="p2">Seu Carrinho</h1>
        </motion.div>

        <div className="flex3">
          <motion.div
            className="esquerda"
            variants={containerCascata}
            initial="hidden"
            animate="visible"
          >
            {products.map((item) => (
              <motion.div className="flex2" key={item} variants={itemCarrinho}>
                <div className="flex4">
                  <img
                    src="/img/Rectangle 9.png"
                    alt="Imagem ilustrativa do pedido"
                  />
                  <div>
                    <h2 className="p3">Café Americano</h2>
                    <p className="p4">Tradicional sem açucar</p>
                    <div className="buttonq">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        -
                      </motion.button>
                      <h2>1</h2>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        +
                      </motion.button>
                    </div>
                  </div>
                </div>
                <h2 className="p5">R$10.00</h2>
              </motion.div>
            ))}

            <motion.div variants={itemCarrinho}>
              <h2 className="p6">Alguma Observação ?</h2>
              <input type="text" placeholder="Ex: Pouco gelo" />
            </motion.div>
          </motion.div>

          <motion.div
            className="direita"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
          >
            <h2 className="p7">Resumo do pedido</h2>
            <div className="flex5">
              <p>Subtotal</p>
              <p>R$20.00</p>
            </div>
            <div className="flex5">
              <p>Taxa de entrega</p>
              <p>R$4.99</p>
            </div>
            <div className="flex5">
              <h2>Total</h2>
              <h2>R$ 31.89</h2>
            </div>
            <motion.button
              type="button"
              className="buttonp"
              onClick={() => navigate("/cliente5")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Ir para pagamento
            </motion.button>
            <p className="p8">Entregar estimada 18-25 min</p>
          </motion.div>
        </div>
      </main>
    </>
  );
}
