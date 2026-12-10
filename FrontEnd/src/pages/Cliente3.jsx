import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiUrl } from "../api";
import { useCart } from "../context/CartContext";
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
  const [cafeteria, setCafeteria] = useState(null);
  const [produtos, setProdutos] = useState([]);
  const { id } = useParams();
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const { cart, adicionarProduto } = useCart();
  function adicionarAoCarrinho(produto) {
    const sucesso = adicionarProduto(produto, cafeteria);

  if (!sucesso) {
    toast.error(
      "Seu carrinho já possui produtos de outra cafeteria. Finalize ou limpe o carrinho antes de escolher outra loja.",
      {
        duration: 5000,
        style: {
          background: "#3E2723",
          color: "#FFF8E7",
          border: "1px solid #D4AF37",
        },
        iconTheme: {
          primary: "#E57373",
          secondary: "#3E2723",
        },
      },
    );
    return;
  }

  toast.success(`${produto.nome} adicionado ao carrinho!`, {
    duration: 3000,
    style: {
      background: "#3E2723",
      color: "#FFF8E7",
      border: "1px solid #D4AF37",
    },
    iconTheme: {
      primary: "#D4AF37",
      secondary: "#3E2723",
    },
  });
  }
  const subtotal = cart.itens.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0,
  );

  const total = subtotal + cart.taxaEntrega;

  useEffect(() => {
    async function buscarDados() {
      try {
        setCarregando(true);
        setErro("");

      const res = await fetch(apiUrl(`/Bcafeterias/${id}`));


        const dados = await res.json();

        if (!res.ok) {
          throw new Error(dados.message || "Erro ao buscar cafeteria");
        }

        setCafeteria(dados.cafeteria);
        setProdutos(dados.produtos);
      } catch (error) {
        console.log(error);
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    buscarDados();
  }, [id]);

  if (erro) {
    return <p>{erro}</p>;
  }

  if (!cafeteria) {
    return <p>Cafeteria não encontrada.</p>;
  }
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
          <h1 className="p2">{cafeteria.nome}</h1>
          <p className="p3">{cafeteria.descricao}</p>
          <p className="p4">
            {" "}
            {cafeteria.tempo_entrega} * R$
            {Number(cafeteria.taxa_entrega).toFixed(2).replace(".", ",")}{" "}
            entrega
          </p>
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

            {produtos.map((produto) => (
              <motion.div
                className="flex3"
                key={produto.id}
                variants={itemCascata}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
              >
                <div className="flex2">
                  <img
                    src={produto.imagem || "/img/Rectangle 7.png"}
                    alt={produto.nome}
                  />

                  <div>
                    <h1 className="p5">{produto.nome}</h1>
                    <p className="p6">{produto.descricao}</p>
                    <h2 className="p7">
                      R${Number(produto.preco).toFixed(2).replace(".", ",")}
                    </h2>
                  </div>
                </div>

                <motion.button
                  type="button"
                  className="buttonad"
                  onClick={() => adicionarAoCarrinho(produto)}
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
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <h1 className="p8">Seu pedido</h1>
            <p className="p9">{cafeteria.nome}</p>

            {cart.itens.length === 0 ? (
              <p>Seu carrinho está vazio.</p>
            ) : (
              cart.itens.map((item) => (
                <div className="itens" key={item.id}>
                  <img
                    src={item.imagem || "/img/Rectangle 9.png"}
                    alt={item.nome}
                  />

                  <div>
                    <h2 className="p10">{item.nome}</h2>
                    <p className="p11">
                      {item.quantidade} x R$
                      {item.preco.toFixed(2).replace(".", ",")}
                    </p>
                  </div>

                  <h2 className="p12">
                    R$
                    {(item.preco * item.quantidade)
                      .toFixed(2)
                      .replace(".", ",")}
                  </h2>
                </div>
              ))
            )}

            <div className="flex4">
              <h2>Total</h2>
              <h2>R${total.toFixed(2).replace(".", ",")}</h2>
            </div>

            <motion.button
              type="button"
              className="buttont"
              disabled={cart.itens.length === 0}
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
