import { Link } from "react-router-dom";
import Header from "../components/Header";
import "./Apresentacao.css";

function Apresentacao() {
    return (
        <>
            <Header mostrarNavegacao={false} />

            <main>
                <section className="intro-hero">
                    <div className="intro-hero-container">
                        <div className="intro-hero-content">
                            <span className="intro-hero-badge">👋 Seja bem-vindo(a)</span>

                            <h1 className="intro-hero-title">
                                Comece a aprender Libras{" "}
                                <span className="intro-hero-highlight">de um jeito simples</span>
                            </h1>

                            <p className="intro-hero-text">
                                O Sinaliza Libras reúne materiais, dicas e caminhos para quem
                                quer dar os primeiros passos na Língua Brasileira de Sinais.
                                A Eva te acompanha em cada sinal.
                            </p>

                            <div className="intro-hero-buttons">
                                <Link to="/cadastrar" className="intro-primary-button">
                                    Criar conta grátis
                                </Link>
                                <Link to="/entrar" className="intro-secondary-button">
                                    Já tenho conta
                                </Link>
                            </div>
                        </div>

                        <div className="intro-hero-image">
                            <img
                                src="/src/assets/eva-libras-01.png"
                                alt="Eva, a robô guia do Sinaliza Libras, fazendo o sinal de eu te amo"
                            />
                            <div className="intro-hero-bubble">
                                Oi! Eu sou a <strong>Eva</strong> e vou te guiar 💛
                            </div>
                        </div>
                    </div>
                </section>

                <section className="intro-features">
                    <h2 className="intro-section-title">O que você vai encontrar</h2>

                    <div className="intro-features-list">
                        <article className="intro-feature-card">
                            <h3>Primeiros sinais</h3>
                            <p>
                                Aprenda sinais do dia a dia, como cumprimentos e expressões
                                básicas, no seu ritmo.
                            </p>
                        </article>

                        <article className="intro-feature-card">
                            <h3>Materiais para estudar</h3>
                            <p>
                                Reunimos cursos, vídeos e outros recursos para você continuar
                                aprendendo.
                            </p>
                        </article>

                        <article className="intro-feature-card">
                            <h3>Dicas para começar</h3>
                            <p>
                                Orientações simples para quem nunca teve contato com a Libras.
                            </p>
                        </article>
                    </div>
                </section>

                <section className="intro-final-call">
                    <h2 className="intro-section-title">Pronta(o) para começar?</h2>
                    <p className="intro-final-call-text">
                        Crie sua conta em menos de um minuto.
                    </p>
                    <Link to="/cadastrar" className="intro-primary-button">
                        Criar conta grátis
                    </Link>
                </section>
            </main>
        </>
    );
}

export default Apresentacao;