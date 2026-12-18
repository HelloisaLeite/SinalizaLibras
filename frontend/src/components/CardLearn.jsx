import { Link } from "react-router-dom";
import "./CardLearn.css";

const labels = {
    gratuito: "Curso gratuito",
    pago: "Curso pago",
    instituicao: "Instituição de ensino",
    aplicativo: "Aplicativo",
    dicionario: "Dicionário de Libras",
    video: "Vídeo educativo",
    material: "Material de apoio",
    projeto: "Projeto de inclusão",
};

function CardLearn({ type, title, text, linkTo }) {
    return (
        <article className="card-learn">
            <span className="card-learn-tag">{labels[type] ?? "Recurso"}</span>

            <h3 className="card-learn-title">{title}</h3>
            <p className="card-learn-text">{text}</p>

            <Link to={linkTo} className="card-learn-button">
                Ver detalhes →
            </Link>
        </article>
    );
}

export default CardLearn;