import { Link } from "react-router-dom";
import "./Learn.css";

// Cada tipo tem o texto da etiqueta e o ícone (usado no quadrado e na etiqueta)
const types = {
    gratuito: { label: "Curso gratuito", icon: "/src/assets/icon-graduation.svg" },
    pago: { label: "Curso pago", icon: "/src/assets/icon-wallet.svg" },
    instituicao: { label: "Instituição de ensino", icon: "/src/assets/icon-institution.svg" },
};

const options = [
    {
        id: 1,
        type: "gratuito",
        title: "Introdução à Libras",
        text: "Curso online e gratuito da Escola Virtual de Governo para dar os primeiros passos.",
        linkTo: "/aprender/1",
    },
    {
        id: 2,
        type: "pago",
        title: "Academia de Libras",
        text: "Escola online de língua de sinais com cursos pagos para diferentes níveis.",
        linkTo: "/aprender/2",
    },
    {
        id: 3,
        type: "pago",
        title: "Cursos de Libras na Udemy",
        text: "Catálogo com cursos pagos de Libras criados por diferentes instrutores.",
        linkTo: "/aprender/3",
    },
    {
        id: 4,
        type: "instituicao",
        title: "INES",
        text: "Instituto Nacional de Educação de Surdos, referência nacional na área.",
        linkTo: "/aprender/4",
    },
    {
        id: 5,
        type: "instituicao",
        title: "Letras Libras · UFSC",
        text: "Graduação em Letras Libras da Universidade Federal de Santa Catarina.",
        linkTo: "/aprender/5",
    },
    {
        id: 6,
        type: "instituicao",
        title: "IFSC Câmpus Palhoça Bilíngue",
        text: "Câmpus de ensino bilíngue em Libras e Português, em Santa Catarina.",
        linkTo: "/aprender/6",
    },
];

function Learn() {
    return (
        <section className="learn" id="aprender">
            <div className="learn-container">
                <div className="learn-header">
                    <div className="learn-header-text">
                        <span className="learn-label">Indicações</span>
                        <h2 className="learn-title">Onde aprender Libras?</h2>
                        <p className="learn-subtitle">
                            Cursos gratuitos e pagos, instituições de ensino, universidades e
                            projetos de inclusão para você escolher o caminho que combina com a
                            sua rotina.
                        </p>
                    </div>
                    <Link to="/recursos" className="learn-all-button">
                        Ver todos os recursos →
                    </Link>
                </div>

                <div className="learn-grid">
                    {options.map((option) => {
                        const type = types[option.type];

                        return (
                            <article className="learn-card" key={option.id}>
                                <div className="learn-card-top">
                                    <span className="learn-tag">
                                        <img src={type.icon} alt="" />
                                        {type.label}
                                    </span>
                                </div>

                                <h3 className="learn-card-title">{option.title}</h3>
                                <p className="learn-card-text">{option.text}</p>

                                <Link to={option.linkTo} className="learn-details-button">
                                    Ver detalhes →
                                </Link>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Learn;