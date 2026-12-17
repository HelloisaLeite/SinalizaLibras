import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <img
                        className="footer-logo"
                        src="/src/assets/logo.png"
                        alt="Logo do Sinaliza Libras"
                    />
                    <p className="footer-description">
                        Um guia para quem quer aprender a Língua Brasileira de Sinais: caminhos,
                        recursos e oportunidades reunidos em um só lugar.
                    </p>
                </div>

                <div className="footer-column">
                    <h3 className="footer-column-title">Guia</h3>
                    <ul className="footer-links">
                        <li><a href="#comecar" className="footer-link">Por onde começar</a></li>
                        <li><a href="#dicas" className="footer-link">Dicas para aprender</a></li>
                        <li><Link to="/recursos" className="footer-link">Todos os recursos</Link></li>
                        <li><a href="#sobre" className="footer-link">Sobre o projeto</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3 className="footer-column-title">Conta</h3>
                    <ul className="footer-links">
                        <li><Link to="/entrar" className="footer-link">Entrar</Link></li>
                        <li><Link to="/cadastrar" className="footer-link">Criar conta</Link></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer;