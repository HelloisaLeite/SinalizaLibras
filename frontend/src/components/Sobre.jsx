import "./Sobre.css";

function Sobre() {
    return (
        <section className="about" id="sobre">
            <div className="about-container">
                <div className="about-content">
                    <span className="about-label">Sobre o projeto</span>
                    <h2 className="about-title">Um guia para aproximar pessoas pela <span className="about-title-highlight">Libras</span></h2>
                    <p className="about-text">
                        O <strong>Sinaliza Libras</strong> não oferece aulas próprias. Nossa proposta é <strong>orientar</strong>:
                        reunimos e organizamos caminhos confiáveis para quem quer aprender a
                        Língua Brasileira de Sinais.
                    </p>
                    <p className="about-text">
                        Quanto mais pessoas se comunicam em Libras, mais acessíveis ficam a
                        escola, o trabalho, a saúde e o dia a dia da comunidade surda. Cada
                        pessoa que aprende ajuda a derrubar uma barreira de comunicação.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Sobre;