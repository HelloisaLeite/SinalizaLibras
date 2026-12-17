import { Link } from "react-router-dom";
import "./Steps.css";

const steps = [
    {
        title: "Conheça o que é Libras",
        text: "A Libras é uma língua completa, com gramática própria, reconhecida por lei no Brasil. Não é mímica nem português sinalizado.",
        linkText: "Ler materiais de apoio",
        linkTo: "#materiais",
        icon: "/src/assets/icon-compass.png",
    },
    {
        title: "Entenda a importância da língua e da comunidade surda",
        text: "Aprender Libras é também conhecer uma cultura. Aproxime-se de quem vive a língua todos os dias.",
        linkText: "Conhecer projetos de inclusão",
        linkTo: "/recursos",
        icon: "/src/assets/icon-community.png",
    },
    {
        title: "Descubra os primeiros conteúdos",
        text: "Comece pelo alfabeto manual, cumprimentos, números e sinais do dia a dia. Um curso introdutório ajuda a organizar os estudos.",
        linkText: "Ver cursos gratuitos",
        linkTo: "/cursos",
        icon: "/src/assets/icon-book.png",
    },
    {
        title: "Encontre recursos e materiais",
        text: "Dicionários, aplicativos e vídeos ajudam a consultar sinais e a revisar o que você aprendeu.",
        linkText: "Explorar todos os recursos",
        linkTo: "/recursos",
        icon: "/src/assets/icon-search.png",
    },
    {
        title: "Continue praticando e evoluindo",
        text: "Pouco e sempre: a prática constante e o contato com pessoas surdas fazem a diferença.",
        linkText: "Ver dicas para aprender",
        linkTo: "#dicas",
        icon: "/src/assets/icon-plant.png",
    },
];

function Steps() {
    return (
        <section className="steps" id="comecar">
            <div className="steps-container">
                <div className="steps-header">
                    <span className="steps-label">Trilha do iniciante</span>
                    <h2 className="steps-title">Por onde começar?</h2>
                    <p className="steps-subtitle">
                        Cinco etapas para sair do zero. Siga no seu ritmo e volte sempre que precisar.
                    </p>
                </div>

                <ol className="steps-list">
                    {steps.map((step, index) => (
                        <li className="step-item" key={step.title}>
                            <div className="step-number">{index + 1}</div>

                            <article className="step-card">
                                <div className="step-card-header">
                                    <img className="step-icon" src={step.icon} alt="" />
                                    <h3 className="step-card-title">{step.title}</h3>
                                </div>
                                <p className="step-card-text">{step.text}</p>
                                {step.linkTo.startsWith("#") ? (
                                    <a href={step.linkTo} className="step-link">
                                        {step.linkText} →
                                    </a>
                                ) : (
                                    <Link to={step.linkTo} className="step-link">
                                        {step.linkText} →
                                    </Link>
                                )}
                            </article>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export default Steps;