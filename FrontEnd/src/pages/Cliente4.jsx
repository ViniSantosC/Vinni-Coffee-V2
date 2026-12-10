import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";

export default function Cliente4() {
  const navigate = useNavigate();

  const { cart, alterarQuantidade, removerProduto } = useCart();

  const [observacao, setObservacao] = useState("");

  const subtotal = cart.itens.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0,
  );

  const total = subtotal + cart.taxaEntrega;

  function moeda(valor) {
    return Number(valor).toFixed(2).replace(".", ",");
  }

  if (cart.itens.length === 0) {
    return (
      <>
        <Header />
        <main>
          <h1>Seu carrinho está vazio.</h1>
          <button className="voltar" type="button" onClick={() => navigate("/cliente1")}>
            Voltar para as cafeterias
          </button>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />

      <main>
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="p1">{cart.cafeteriaNome} * Entrega</p>
          <h1 className="p2">Seu Carrinho</h1>
        </motion.div>

        <div className="flex3">
          <div className="esquerda">
            {cart.itens.map((item) => (
              <motion.div className="flex2" key={item.id} layout>
                <div className="flex4">
                  <img
                    src={item.imagem || "/img/Rectangle 9.png"}
                    alt={item.nome}
                  />

                  <div>
                    <h2 className="p3">{item.nome}</h2>
                    <p className="p4">{item.descricao}</p>

                    <div className="buttonq">
                      <motion.button
                        type="button"
                        onClick={() =>
                          alterarQuantidade(item.id, item.quantidade - 1)
                        }
                      >
                        -
                      </motion.button>

                      <h2>{item.quantidade}</h2>

                      <motion.button
                        type="button"
                        onClick={() =>
                          alterarQuantidade(item.id, item.quantidade + 1)
                        }
                      >
                        +
                      </motion.button>
                    </div>

                    <button className="remover"
                      type="button"
                      onClick={() => removerProduto(item.id)}
                    >
                      Remover
                    </button>
                  </div>
                </div>

                <h2 className="p5">R${moeda(item.preco * item.quantidade)}</h2>
              </motion.div>
            ))}

            <div>
              <h2 className="p6">Alguma observação?</h2>

              <input
                type="text"
                placeholder="Ex: Pouco gelo"
                value={observacao}
                onChange={(e) => setObservacao(e.target.value)}
              />
            </div>
          </div>

          <div className="direita">
            <h2 className="p7">Resumo do pedido</h2>

            <div className="flex5">
              <p>Subtotal</p>
              <p>R${moeda(subtotal)}</p>
            </div>

            <div className="flex5">
              <p>Taxa de entrega</p>
              <p>R${moeda(cart.taxaEntrega)}</p>
            </div>

            <div className="flex5">
              <h2>Total</h2>
              <h2>R${moeda(total)}</h2>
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

            <p className="p8">
              Entrega estimada: {cart.tempoEntrega || "A consultar"}
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
