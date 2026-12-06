import { useNavigate } from "react-router-dom";

export default function Termos() {
  const navigate = useNavigate();

  return (
    <div className="termos-page">
      <header className="termos-topbar">
        <h1 className="termos-logo">VinniCoffee</h1>
        <button
          type="button"
          className="btn-voltar"
          onClick={() => navigate("/cadastro")}
        >
          ← Voltar
        </button>
      </header>

      <main className="termos-container">
        <div className="termos-header">
          <span className="termos-tag">DOCUMENTO LEGAL</span>
          <h1 className="termos-titulo">Termos de Uso e Privacidade</h1>
          <p className="termos-subtitulo">
            Última atualização: Dezembro de 2026
          </p>
        </div>

        <div className="termos-card">
          <section className="termos-secao">
            <h2>1. Aceitação dos Termos</h2>
            <p>
              Ao criar uma conta ou utilizar a plataforma{" "}
              <strong>VinniCoffee</strong>, você concorda com estes Termos de
              Uso. Nossa plataforma conecta amantes de café às melhores
              cafeterias parceiras da sua região para pedidos de entrega ou
              retirada no local.
            </p>
          </section>

          <section className="termos-secao">
            <h2>2. Cadastro e Conta de Usuário</h2>
            <p>
              Para realizar pedidos como cliente ou gerenciar uma cafeteria como
              loja parceira, é necessário fornecer dados verdadeiros e
              atualizados. Você é responsável por manter a confidencialidade da
              sua senha e por todas as atividades realizadas na sua conta.
            </p>
          </section>

          <section className="termos-secao">
            <h2>3. Pedidos, Pagamentos e Entregas</h2>
            <p>
              Os valores dos produtos, taxas de entrega e tempos médios de
              preparo são definidos diretamente por cada cafeteria parceira.
              Após a confirmação do pedido e início do preparo, cancelamentos
              estão sujeitos à política de cada estabelecimento.
            </p>
          </section>

          <section className="termos-secao">
            <h2>4. Responsabilidades das Lojas Parceiras</h2>
            <p>
              As cafeterias cadastradas comprometem-se a manter seu cardápio,
              preços, horários de funcionamento e disponibilidade atualizados em
              tempo real no painel da loja, garantindo a qualidade e segurança
              alimentar dos itens entregues.
            </p>
          </section>

          <section className="termos-secao">
            <h2>5. Privacidade e Proteção de Dados</h2>
            <p>
              Respeitamos a sua privacidade conforme a Lei Geral de Proteção de
              Dados (LGPD). Seus dados pessoais são utilizados exclusivamente
              para processar pedidos, melhorar sua experiência na plataforma e
              comunicar atualizações sobre suas entregas.
            </p>
          </section>
        </div>

        <div className="termos-rodape">
          <p>
            Ficou com alguma dúvida sobre nossos termos? Entre em contato pelo
            e-mail <strong>suporte@vinnicoffee.com.br</strong>.
          </p>
        </div>
      </main>
    </div>
  );
}
