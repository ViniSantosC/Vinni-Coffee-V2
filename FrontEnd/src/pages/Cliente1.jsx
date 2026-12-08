import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { jwtDecode } from "jwt-decode";
import Header from "../components/Header";

const featured = [1, 2, 3];

const containerCascata = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemCascata = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

const MotionLink = motion.create(Link);

export default function Cliente1() {
  const storedToken = localStorage.getItem("token");
  const token = jwtDecode(storedToken);

  const nome = token.nome;
  const hoje = new Date();

  const dataFormatada = hoje.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });
  return (
    <>
      <Header />
      <main>
        <motion.div
          className="pesquisa"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <p>{dataFormatada.toUpperCase()}</p>
          <h1>Bom dia, {nome}.</h1>
          <input
            type="text"
            id="pesquisa"
            placeholder="Buscar cafeterias,cafés ou sabores..."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
        >
          <h2 className="sub">ESCOLHA SEU RITUAL</h2>
          <div className="flex2">
            <h1 className="titulo">Explorer por categoria</h1>
            <a href="#categorias">Ver todas</a>
          </div>
        </motion.div>

        <motion.div
          className="categorias"
          variants={containerCascata}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="categoria"
            variants={itemCascata}
            whileHover={{ y: -5, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <img src="/img/xicara-de-cafe (3).png" alt="" />
            <h2>quente</h2>
          </motion.div>

          <motion.div
            className="categoria"
            variants={itemCascata}
            whileHover={{ y: -5, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <img src="/img/floco-de-neve.png" alt="" />
            <h2>gelado</h2>
          </motion.div>

          <motion.div
            className="categoria"
            variants={itemCascata}
            whileHover={{ y: -5, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <img src="/img/restaurante.png" alt="" />
            <h2>comida</h2>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.25 }}
        >
          <h2 className="sub">PERTO DE VOCÊ</h2>
          <div className="flex2">
            <h1 className="titulo">Cafeterias em destaque</h1>
            <a href="#destaques">Filtar por distancia</a>
          </div>
        </motion.div>

        <motion.div
          className="destaques"
          variants={containerCascata}
          initial="hidden"
          animate="visible"
        >
          {featured.map((item) => (
            <MotionLink
              className="destaque"
              to="/cliente3"
              key={item}
              variants={itemCascata}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
            >
              <img src="/img/Rectangle 9.png" alt="" />
              <div>
                <p className="p1">aberta</p>
                <h2 className="p2">Casa Orfeu</h2>
                <p className="p3">
                  <span>4.5</span> 18-25 min
                </p>
                <p className="p4">cafe especial * R$4,99</p>
              </div>
            </MotionLink>
          ))}
        </motion.div>
      </main>
    </>
  );
}
