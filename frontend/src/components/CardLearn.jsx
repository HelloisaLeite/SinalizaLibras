import { Link } from "react-router-dom";
import "./CardLearn.css";

// Texto da etiqueta de cada tipo
const labels = {
    gratuito: "Curso gratuito",
    pago: "Curso pago",
    instituicao: "Instituição de ensino",
};

function CardLearn({ type, title, text, linkTo }) {
    return (
        <article className="card-learn">
            <span className="card-learn-tag">{labels[type]}</span>

            <h3 className="card-learn-title">{title}</h3>
            <p className="card-learn-text">{text}</p>

            <Link to={linkTo} className="card-learn-button">
                Ver detalhes →
            </Link>
        </article>
    );
}

export default CardLearn;