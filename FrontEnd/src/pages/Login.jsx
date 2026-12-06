import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(false);

  // Carrega o e-mail salvo caso o usuário tenha marcado "Lembrar de mim" antes
  useEffect(() => {
    const emailSalvo = localStorage.getItem("vinnicoffee_email");
    if (emailSalvo) {
      setEmail(emailSalvo);
      setLembrar(true);
    }
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    // Salva ou remove o e-mail do navegador
    if (lembrar) {
      localStorage.setItem("vinnicoffee_email", email);
    } else {
      localStorage.removeItem("vinnicoffee_email");
    }

    try {
      const res = await fetch("http://localhost:3001/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          senha,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "E-mail ou senha inválidos.");
        return;
      }

      // Redireciona conforme o tipoConta retornado pelo seu backend
      if (data.tipoConta === "loja") {
        navigate("/loja1");
      } else {
        navigate("/cliente1");
      }
    } catch (error) {
      console.error("Erro ao conectar:", error);
      alert("Erro ao conectar com o servidor.");
    }
  }

  return (
    <main>
      <div className="esquerda">
        <span className="logo">VinniCoffee</span>
        <div>
          <h1 className="titulo">
            Seu momento.
            <br />
            Seu café
          </h1>
          <p>
            Uma só plataforma para encontrar sabores, <br />
            cafeterias e bons momentos perto de você.
          </p>
        </div>
        <p className="ult">Mais que café, bons momentos.</p>
      </div>

      <div className="direita">
        <span className="t1">BEM-VINDO DE VOLTA</span>
        <h2 className="t2">Acesse sua conta</h2>
        <p className="t3">Continue sua jornada com VinniCoffee.</p>

        <form className="formulario" onSubmit={handleSubmit}>
          <div className="campo">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="senha">Senha</label>
            <input
              id="senha"
              type="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <div className="opcoes-login">
            <label className="lembrar-container">
              <input
                type="checkbox"
                checked={lembrar}
                onChange={(e) => setLembrar(e.target.checked)}
              />
              <span>Lembrar de mim</span>
            </label>

            <Link to="/recuperar-senha" className="esqueci-senha">
              Esqueceu a senha?
            </Link>
          </div>

          <button type="submit" className="buttonp">
            Entrar
          </button>
        </form>

        <p className="t6">
          Não tem uma Conta? <Link to="/cadastro">Criar conta</Link>
        </p>
      </div>
    </main>
  );
}
