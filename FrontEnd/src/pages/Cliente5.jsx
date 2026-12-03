import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../components/Header";

export default function Cliente5() {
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
          <h2 className="p1">etapa 2 de 3</h2>
          <h1 className="p2">Como você vai pagar ?</h1>
        </motion.div>

        <div className="flex2">
          <motion.div
            className="direita"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
          >
            <motion.div
              className="cartao"
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <h2 className="logo1">VinniCoffee</h2>
              <div className="chip"></div>
              <h2 className="numero">1000 22999 3999</h2>
              <div className="flex3">
                <p className="nome">vinicius santos</p>
                <div>
                  <p className="p3">Demo sem valor</p>
                  <p className="p4">12/28</p>
                </div>
              </div>
            </motion.div>

            <p className="p5">✔ Cartão demonstrativo selecionado</p>
            <p className="p6">
              Este cartão tem o fim exclusivamente de demonstração.
            </p>
            <motion.button
              type="button"
              className="buttona"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Adicionar outro Cartão Ficticio
            </motion.button>
          </motion.div>

          <motion.div
            className="esquerda"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.18, ease: "easeOut" }}
          >
            <h2 className="titulo">Endereço de Entregar</h2>
            <input type="text" placeholder="Ex: Vila São Jose" />
            <h2 className="titulo">Resumo</h2>
            <div className="space">
              <p>Casa Orfeu</p>
              <p>R$35.00</p>
            </div>
            <motion.button
              type="button"
              onClick={() => navigate("/cliente6")}
              className="buttons"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Simular pagamento
            </motion.button>
            <p className="p7">Você vai ver uma Confimarção</p>
          </motion.div>
        </div>
      </main>
    </>
  );
}
