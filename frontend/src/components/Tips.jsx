import "./Tips.css";

const tips = [
    {
        id: 1,
        slug: "pratica",
        title: "Pratique um pouco todos os dias",
        text: "Dez minutos diários rendem mais do que uma longa sessão por semana. Revise sinais e treine em frente ao espelho.",
        icon: "/src/assets/icon-repeat.png",
    },
    {
        id: 2,
        slug: "conversa",
        title: "Converse com pessoas surdas",
        text: "É no contato real que a língua ganha vida. Procure associações, eventos e grupos da sua cidade.",
        icon: "/src/assets/icon-community.svg",
    },
    {
        id: 3,
        slug: "expressao",
        title: "Use o rosto e o corpo",
        text: "Expressões faciais e corporais fazem parte da gramática da Libras: mudam o sentido e a intensidade do que é dito.",
        icon: "/src/assets/icon-smile.svg",
    },
    {
        id: 4,
        slug: "cultura",
        title: "Respeite a cultura surda",
        text: "Aprenda com humildade, valorize quem ensina e conheça a história e as conquistas da comunidade surda.",
        icon: "/src/assets/icon-heart.svg",
    },
    {
        id: 5,
        slug: "materiais",
        title: "Combine diferentes materiais",
        text: "Misture curso, dicionário, aplicativo e vídeos. Cada formato reforça o aprendizado de um jeito.",
        icon: "/src/assets/icon-layers.svg",
    },
];

function Tips() {
    return (
        <section className="tips" id="dicas">
            <div className="tips-container">
                <div className="tips-header">
                    <span className="tips-label">Na prática</span>
                    <h2 className="tips-title">Dicas para aprender Libras</h2>
                    <p className="tips-subtitle">
                        Pequenos hábitos que fazem o aprendizado avançar.
                    </p>
                </div>

                <div className="tips-grid">
                    {tips.map((tip) => (
                        <article className="tip-card" key={tip.id}>
                            <div className={`tip-icon tip-icon-${tip.slug}`}>
                                <img src={tip.icon} alt="" />
                            </div>
                            <h3 className="tip-card-title">{tip.title}</h3>
                            <p className="tip-card-text">{tip.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Tips;