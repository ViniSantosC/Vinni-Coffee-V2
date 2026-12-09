import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

const carrinhoInicial = {
  cafeteriaId: null,
  cafeteriaNome: "",
  taxaEntrega: 0,
  tempoEntrega: "",
  itens: [],
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const salvo = localStorage.getItem("carrinho");
      return salvo ? JSON.parse(salvo) : carrinhoInicial;
    } catch {
      return carrinhoInicial;
    }
  });

  useEffect(() => {
    localStorage.setItem("carrinho", JSON.stringify(cart));
  }, [cart]);

  function adicionarProduto(produto, cafeteria) {
    if (cart.cafeteriaId !== null && cart.cafeteriaId !== cafeteria.id) {
      return false;
    }

    setCart((anterior) => {
      const existente = anterior.itens.find((item) => item.id === produto.id);

      let itens;

      if (existente) {
        itens = anterior.itens.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item,
        );
      } else {
        itens = [
          ...anterior.itens,
          {
            id: produto.id,
            nome: produto.nome,
            descricao: produto.descricao,
            imagem: produto.imagem,
            preco: Number(produto.preco),
            quantidade: 1,
          },
        ];
      }

      return {
        cafeteriaId: cafeteria.id,
        cafeteriaNome: cafeteria.nome,
        taxaEntrega: Number(cafeteria.taxa_entrega || 0),
        tempoEntrega: cafeteria.tempo_entrega || "",
        itens,
      };
    });

    return true;
  }

  function alterarQuantidade(produtoId, quantidade) {
    setCart((anterior) => ({
      ...anterior,
      itens: anterior.itens
        .map((item) => (item.id === produtoId ? { ...item, quantidade } : item))
        .filter((item) => item.quantidade > 0),
    }));
  }

  function removerProduto(produtoId) {
    setCart((anterior) => {
      const itens = anterior.itens.filter((item) => item.id !== produtoId);

      if (itens.length > 0) {
        return {
          ...anterior,
          itens,
        };
      }

      return carrinhoInicial;
    });
  }

  function limparCarrinho() {
    setCart(carrinhoInicial);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        adicionarProduto,
        alterarQuantidade,
        removerProduto,
        limparCarrinho,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const contexto = useContext(CartContext);

  if (!contexto) {
    throw new Error("useCart precisa estar dentro de CartProvider");
  }

  return contexto;
}
