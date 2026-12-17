import { Link } from "react-router-dom";
import "./Header.css";

function Header({ mostrarNavegacao = true, mostrarBotoes = true }) {
    return (
        <header>
            <div className="header-content">
                <div className="logo">
                    <Link to="/inicio">
                        <img
                            src="/src/assets/logo.png"
                            alt="Ícone do Sinaliza Libras"
                        />
                    </Link>
                </div>

                {mostrarNavegacao && (
                    <div className="nav-container">
                        <nav>
                            <a href="#comecar">Por onde começar</a>
                            <a href="#aprender">Onde aprender</a>
                            <a href="#dicas">Dicas</a>
                            <a href="#sobre">Sobre</a>
                            <Link to="/recursos">Recursos</Link>
                        </nav>
                    </div>
                )}

                {mostrarBotoes && (
                    <div className="auth-buttons">
                        <Link to="/entrar" className="login-button">
                            Entrar
                        </Link>
                        <Link to="/cadastrar" className="signup-button">
                            Cadastrar
                        </Link>
                    </div>
                )}
            </div>

            <div className="line"></div>
        </header>
    );
}

export default Header;