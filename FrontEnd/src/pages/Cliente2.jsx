import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Header from "../components/Header";

const stores = [1, 2, 3];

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
  const [cafeterias, setCafeterias] = useState([]);
  const [especialidade, setEspecialidade] = useState("");
  const [pagina, setPagina] = useState(0);

  const porPagina = 5;

  const inicio = pagina * porPagina;

  const cafeteriasExibidas = cafeterias.slice(inicio, inicio + porPagina);

  const totalPaginas = Math.ceil(cafeterias.length / porPagina);

  useEffect(() => {
    async function BuscarCafeterias() {
      try {
        const parametros = new URLSearchParams();

        if (especialidade) {
          parametros.set("especialidade", especialidade);
        }

        const res = await fetch(
          `http://localhost:3001/Bcafeterias?${parametros.toString()}`,
        );

        if (!res.ok) {
          throw new Error("Erro ao buscar cafeterias");
        }

        const dados = await res.json();
        setCafeterias(dados);
        setPagina(0);
      } catch (error) {
        console.log(error);
      }
    }

    BuscarCafeterias();
  }, [especialidade]);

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
            onClick={() => setEspecialidade("")}
            type="button"
            className="buttons"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Todas
          </motion.button>
          <motion.button
            onClick={() => setEspecialidade("Café especial")}
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Café especial
          </motion.button>
          <motion.button
            onClick={() => setEspecialidade("Brunch")}
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Brunch
          </motion.button>
          <motion.button
            onClick={() => setEspecialidade("Doces")}
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Doces
          </motion.button>
        </motion.div>

        <div className="container-lojas">
          <button
            type="button"
            className="seta"
            onClick={() => setPagina((anterior) => anterior - 1)}
            disabled={pagina === 0}
          >
            &#10094;
          </button>

          <motion.div
            className="lojas"
            variants={containerCascata}
            initial="hidden"
            animate="visible"
          >
            {cafeteriasExibidas.map((item) => (
              <MotionLink
                to={`/cliente3/${item.id}`}
                className="loja"
                key={item.id}
                variants={cardLoja}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
              >
                <img
                  src={item.imagem || "/img/Rectangle 13.png"}
                  alt={item.nome}
                />

                <div className="flex3">
                  <h2 className="p">{item.nome}</h2>
                </div>

                <p className="p2">
                  {item.bairro} * {item.cidade}
                </p>

                <div className="flex3">
                  <p className="p3">{item.tempo_entrega} min</p>
                  <p className="p4">
                    R${Number(item.taxa_entrega).toFixed(2).replace(".", ",")}
                  </p>
                </div>
              </MotionLink>
            ))}
          </motion.div>

          <button
            type="button"
            className="seta"
            onClick={() => setPagina((anterior) => anterior + 1)}
            disabled={pagina >= totalPaginas - 1}
          >
            &#10095;
          </button>
        </div>
      </main>
    </>
  );
}
