
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import "./Cadastro.css";

function Cadastro() {
    const navigate = useNavigate();
    const { cadastro } = useAuth();

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setErro("");

        if (senha !== confirmarSenha) {
            setErro("As senhas não são iguais.");
            return;
        }

        setCarregando(true);

        try {
            await cadastro(nome, email, senha);
            navigate("/");
        } catch (error) {
            setErro(
                error.response?.data?.detail ||
                "Não foi possível criar sua conta. Tente novamente."
            );
        } finally {
            setCarregando(false);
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
                    <p className="signup-subtitle">
                        É grátis e leva menos de um minuto.
                    </p>

                    <div className="signup-field">
                        <label htmlFor="nome">Nome</label>
                        <input
                            id="nome"
                            type="text"
                            placeholder="Seu nome"
                            value={nome}
                            onChange={(event) => setNome(event.target.value)}
                            required
                        />
                    </div>

                    <div className="signup-field">
                        <label htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="voce@email.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="signup-password-row">
                        <div className="signup-field">
                            <label htmlFor="senha">Senha</label>
                            <input
                                id="senha"
                                type="password"
                                placeholder="••••••"
                                value={senha}
                                onChange={(event) => setSenha(event.target.value)}
                                required
                            />
                        </div>

                        <div className="signup-field">
                            <label htmlFor="confirmar-senha">Confirmar</label>
                            <input
                                id="confirmar-senha"
                                type="password"
                                placeholder="••••••"
                                value={confirmarSenha}
                                onChange={(event) => setConfirmarSenha(event.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {erro && <p className="signup-error">{erro}</p>}

                    <button
                        type="submit"
                        className="signup-submit-button"
                        disabled={carregando}
                    >
                        {carregando ? "Criando conta..." : "Criar conta"}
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
