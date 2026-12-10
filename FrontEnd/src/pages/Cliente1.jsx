import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { apiUrl } from "../api";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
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
  const [produtos, setProdutos] = useState([]);
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("");
  const [pagina, setPagina] = useState(0);
  const { adicionarProduto } = useCart();

  const porPagina = 5;
  const inicio = pagina * porPagina;

  const produtosExibidos = produtos.slice(inicio, inicio + porPagina);

  const totalPaginas = Math.ceil(produtos.length / porPagina);

  useEffect(() => {
    async function BuscarProdutos() {
      try {
        const parametros = new URLSearchParams();

        if (busca.trim()) {
          parametros.set("busca", busca);
        }

        if (categoria) {
          parametros.set("categoria", categoria);
        }

        const res = await fetch(apiUrl(`/Bprodutos?${parametros.toString()}`));

        if (!res.ok) {
          throw new Error("Erro ao buscar produtos");
        }

        const dados = await res.json();

        setProdutos(dados);
        setPagina(0);
      } catch (error) {
        console.log(error);
      }
    }

    BuscarProdutos();
  }, [busca, categoria]);
  function adicionarAoCarrinho(produto) {
    const cafeteria = {
      id: produto.loja_id,
      nome: produto.cafeteria_nome,
      taxa_entrega: produto.taxa_entrega,
      tempo_entrega: produto.tempo_entrega,
    };

    const sucesso = adicionarProduto(produto, cafeteria);

  if (!sucesso) {
    toast.error(
      "Seu carrinho já possui produtos de outra cafeteria. Finalize ou limpe o carrinho antes de escolher outra loja.",
      {
        duration: 5000, 
      },
    );
    return;
  }

  toast.success(`${produto.nome} adicionado ao carrinho!`);

  }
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
            placeholder="Buscar cafés ou sabores..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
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
            <a
              onClick={() => {
                setCategoria("");
              }}
            >
              Ver todas
            </a>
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
            onClick={() => setCategoria("cafés")}
            variants={itemCascata}
            whileHover={{ y: -5, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <img
              src="/img/xicara-de-cafe (3).png"
              alt="Xícara de café representando a categoria de cafés"
            />
            <h2>Cafe</h2>
          </motion.div>

          <motion.div
            className="categoria"
            onClick={() => setCategoria("comidas")}
            variants={itemCascata}
            whileHover={{ y: -5, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <img
              src="/img/restaurante.png"
              alt="Prato representando a categoria de comidas"
            />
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

        <div className="container-destaques">
          <button
            type="button"
            className="seta"
            onClick={() => setPagina((anterior) => anterior - 1)}
            disabled={pagina === 0}
          >
            &#10094;
          </button>

          <motion.div
            className="destaques"
            variants={containerCascata}
            initial="hidden"
            animate="visible"
          >
            {produtosExibidos.map((produto) => (
              <motion.div
                className="destaque"
                key={produto.id}
                variants={itemCascata}
                whileHover={{ y: -6 }}
              >
                <img src={produto.imagem} alt={produto.nome} />

                <div>
                  <h2 className="p2">{produto.nome}</h2>

                  <p className="p3">{produto.categoria}</p>

                  <p className="p4">R$ {Number(produto.preco).toFixed(2)}</p>

                  <p>{produto.cafeteria_nome}</p>

                  <button
                    type="button"
                    onClick={() => adicionarAoCarrinho(produto)}
                  >
                    Adicionar ao carrinho
                  </button>
                </div>
              </motion.div>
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
