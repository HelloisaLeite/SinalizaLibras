import { Link } from "react-router-dom";
import "./Resources.css";

const categories = [
    {
        id: 1,
        slug: "dicionarios",
        title: "Dicionários de Libras",
        count: 2,
        icon: "/src/assets/icon-book.png",
        linkTo: "/recursos/dicionarios",
    },
    {
        id: 2,
        slug: "aplicativos",
        title: "Aplicativos",
        count: 2,
        icon: "/src/assets/icon-phone.svg",
        linkTo: "/recursos/aplicativos",
    },
    {
        id: 3,
        slug: "videos",
        title: "Vídeos educativos",
        count: 3,
        icon: "/src/assets/icon-video.svg",
        linkTo: "/recursos/videos",
    },
    {
        id: 4,
        slug: "materiais",
        title: "Materiais de apoio",
        count: 1,
        icon: "/src/assets/icon-document.svg",
        linkTo: "/recursos/materiais",
    },
];

function Resources() {
    return (
        <section className="resources" id="materiais">
            <div className="resources-container">
                <div className="resources-header">
                    <span className="resources-label">Ferramentas</span>
                    <h2 className="resources-title">Materiais e recursos</h2>
                    <p className="resources-subtitle">
                        Tenha sempre à mão ferramentas para consultar sinais, revisar e manter
                        o contato com a língua.
                    </p>
                </div>

                <div className="resources-grid">
                    {categories.map((category) => (
                        <article className="resource-card" key={category.id}>
                            <div className={`resource-icon resource-icon-${category.slug}`}>
                                <img src={category.icon} alt="" />
                            </div>

                            <h3 className="resource-card-title">{category.title}</h3>
                            <p className="resource-card-count">
                                {category.count} {category.count === 1 ? "indicação" : "indicações"}
                            </p>

                            <Link to={category.linkTo} className="resource-link">
                                Ver lista →
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Resources;