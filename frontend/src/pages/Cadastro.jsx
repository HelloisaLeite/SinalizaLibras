
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "./Cadastro.css";

function Cadastro() {
  const navigate = useNavigate();
  const { cadastro } = useAuth();

  async function handleSubmit(event) {
    event.preventDefault();

    const dados = new FormData(event.currentTarget);
    const nome = dados.get("nome");
    const email = dados.get("email");
    const senha = dados.get("senha");
    const confirmarSenha = dados.get("confirmar-senha");

    if (senha !== confirmarSenha) {
      alert("As senhas não coincidem!");
      return;
    }

    try {
      await cadastro(nome, email, senha);
      alert("Conta criada com sucesso!");
      navigate("/inicio");
    } catch (error) {
      alert(
        error.response?.data?.detail ||
        "Não foi possível criar sua conta. Tente novamente."
      );
    }
  }

  return (
    <main className="signup-page">
      <section className="signup-presentation">
        <Link to="/" className="signup-logo-link">
          <img
            src="/src/assets/logo.png"
            alt="Sinaliza Libras"
            className="signup-logo"
          />
        </Link>

        <p className="signup-speech-bubble">
          Vamos começar? Eu te acompanho em cada sinal! 🧡
        </p>

        <div className="signup-mascot">
          <img
            src="/src/assets/eva-libras-01.png"
            alt="Eva, a robô guia do Sinaliza Libras, fazendo o sinal de eu te amo"
          />
        </div>
      </section>

      <section className="signup-form-section">
        <form className="signup-form" onSubmit={handleSubmit}>
          <h1 className="signup-title">Crie sua conta</h1>
          <p className="signup-subtitle">É grátis e leva menos de um minuto.</p>

          <div className="signup-field">
            <label htmlFor="nome">Nome</label>
            <input id="nome" name="nome" type="text" placeholder="Seu nome" required />
          </div>

          <div className="signup-field">
            <label htmlFor="email">E-mail</label>
            <input id="email" name="email" type="email" placeholder="voce@email.com" required />
          </div>

          <div className="signup-password-row">
            <div className="signup-field">
              <label htmlFor="senha">Senha</label>
              <input id="senha" name="senha" type="password" placeholder="••••••••" required />
            </div>

            <div className="signup-field">
              <label htmlFor="confirmar-senha">Confirmar</label>
              <input id="confirmar-senha" name="confirmar-senha" type="password" placeholder="••••••••" required />
            </div>
          </div>

          <button type="submit" className="signup-submit-button">
            Criar conta
          </button>

          <p className="signup-login-text">
            Já tem conta?{" "}
            <Link to="/entrar" className="signup-login-link">
              Entrar
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Cadastro;
