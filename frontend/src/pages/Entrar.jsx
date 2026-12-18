
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import "./Entrar.css";

function Entrar() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        setErro("");
        setCarregando(true);

        try {
            await login(email, senha);
            navigate("/");
        } catch (error) {
            setErro(
                error.response?.data?.detail ||
                "Não foi possível realizar o login. Tente novamente."
            );
        } finally {
            setCarregando(false);
        }
    }

    return (
        <main className="signin-page">
            <section className="signin-presentation">
                <Link to="/" className="signin-logo-link">
                    <img
                        src="/src/assets/logo.png"
                        alt="Sinaliza Libras"
                        className="signin-logo"
                    />
                </Link>

                <p className="signin-speech-bubble">
                    Oi de novo! Pronta(o) para aprender mais sinais hoje? 👋
                </p>

                <div className="signin-mascot">
                    <img
                        src="/src/assets/eva-libras-01.png"
                        alt="Eva, a robô guia do Sinaliza Libras, fazendo o sinal de eu te amo"
                    />
                </div>
            </section>

            <section className="signin-form-section">
                <form className="signin-form" onSubmit={handleSubmit}>
                    <h1 className="signin-title">Que bom te ver de novo!</h1>
                    <p className="signin-subtitle">
                        Entre para continuar seus estudos com a Eva.
                    </p>

                    <div className="signin-field">
                        <label htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="voce@email.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="signin-field">
                        <label htmlFor="senha">Senha</label>
                        <input
                            id="senha"
                            name="senha"
                            type="password"
                            placeholder="••••••••"
                            value={senha}
                            onChange={(event) => setSenha(event.target.value)}
                            required
                        />
                    </div>

                    {erro && <p className="signin-error">{erro}</p>}

                    <button
                        type="submit"
                        className="signin-submit-button"
                        disabled={carregando}
                    >
                        {carregando ? "Entrando..." : "Entrar"}
                    </button>

                    <p className="signin-register-text">
                        Ainda não tem conta?{" "}
                        <Link to="/cadastrar" className="signin-register-link">
                            Cadastre-se
                        </Link>
                    </p>
                </form>
            </section>
        </main>
    );
}

export default Entrar;
