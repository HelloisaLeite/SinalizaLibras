import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
    return (
        <section className="hero">
            <div className="hero-container">
                <div className="hero-content">
                    <span className="hero-badge">✨ Olá! Eu sou a Eva</span>

                    <h1 className="hero-title">
                        Aprender LIBRAS pode ser uma{" "}
                        <span className="hero-highlight">ótima iniciativa</span>
                    </h1>

                    <p className="hero-text">
                        Sou sua guia no Sinaliza Libras. Vamos juntos descobrir os
                        primeiros sinais e aproximar ouvintes e surdos?
                    </p>

                    <div className="hero-buttons">
                        <Link to="/recursos" className="explore-button">Explorar materiais →</Link>
                        <Link to="/cadastrar" className="account-button">Criar minha conta</Link>
                    </div>
                </div>

                <div className="hero-image">
                    <img src="/src/assets/eva-libras-01.png" alt="Eva, a robô guia do Sinaliza Libras, fazendo o sinal de eu te amo" />
                    <div className="hero-bubble">
                        Esse sinal significa <strong>“eu te amo”</strong> 💛
                    </div>
                </div>

                
            </div>
        </section>
    );
}

export default Hero;