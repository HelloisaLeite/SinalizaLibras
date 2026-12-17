import { useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import CardLearn from "../components/CardLearn.jsx"; // ajuste o caminho se o seu for diferente
import "./Recursos.css";

// Enquanto a API não fica pronta, os dados vêm deste array.
// Quando ela estiver pronta, é só trocar por um fetch (veja o comentário abaixo).
const resources = [
    // Cursos gratuitos
    {
        id: 1,
        type: "gratuito",
        title: "Introdução à Libras",
        text: "Curso online e gratuito da Escola Virtual de Governo para dar os primeiros passos.",
    },
    {
        id: 7,
        type: "gratuito",
        title: "Libras na prática",
        text: "Videoaulas gratuitas com vocabulário e frases do dia a dia.",
    },
    // Cursos pagos
    {
        id: 2,
        type: "pago",
        title: "Academia de Libras",
        text: "Escola online de língua de sinais com cursos pagos para diferentes níveis.",
    },
    {
        id: 3,
        type: "pago",
        title: "Cursos de Libras na Udemy",
        text: "Catálogo com cursos pagos de Libras criados por diferentes instrutores.",
    },
    // Instituições de ensino
    {
        id: 4,
        type: "instituicao",
        title: "INES",
        text: "Instituto Nacional de Educação de Surdos, referência nacional na área.",
    },
    {
        id: 5,
        type: "instituicao",
        title: "Letras Libras · UFSC",
        text: "Graduação em Letras Libras da Universidade Federal de Santa Catarina.",
    },
    {
        id: 6,
        type: "instituicao",
        title: "IFSC Câmpus Palhoça Bilíngue",
        text: "Câmpus de ensino bilíngue em Libras e Português, em Santa Catarina.",
    },
    // Aplicativos
    {
        id: 8,
        type: "aplicativo",
        title: "Hand Talk",
        text: "Aplicativo que traduz textos e áudios para Libras com um avatar 3D.",
    },
    {
        id: 9,
        type: "aplicativo",
        title: "VLibras",
        text: "Ferramenta do governo federal que traduz conteúdos digitais para Libras.",
    },
    // Dicionários de Libras
    {
        id: 10,
        type: "dicionario",
        title: "Dicionário de Libras do INES",
        text: "Consulta de sinais em Libras com vídeos e descrição de cada sinal.",
    },
    {
        id: 11,
        type: "dicionario",
        title: "Spread the Sign",
        text: "Dicionário internacional de línguas de sinais, com Libras entre elas.",
    },
    // Vídeos educativos
    {
        id: 12,
        type: "video",
        title: "Canal de aulas de Libras",
        text: "Playlist de vídeos curtos para treinar o alfabeto e os primeiros sinais.",
    },
    {
        id: 13,
        type: "video",
        title: "Cultura e comunidade surda",
        text: "Vídeos sobre a história, a cultura e a identidade da comunidade surda.",
    },
    // Materiais de apoio
    {
        id: 14,
        type: "material",
        title: "Apostila de Libras básica",
        text: "Material em PDF com alfabeto manual, números e cumprimentos.",
    },
    // Projetos de inclusão
    {
        id: 15,
        type: "projeto",
        title: "Projeto de inclusão em Libras",
        text: "Iniciativa que leva aulas e ações de acessibilidade para escolas e comunidades.",
    },
];

// Texto de cada filtro. "type" precisa ser igual ao type usado nos recursos.
const filters = [
    { type: "todos", label: "Todos" },
    { type: "gratuito", label: "Cursos gratuitos" },
    { type: "pago", label: "Cursos pagos" },
    { type: "instituicao", label: "Instituições de ensino" },
    { type: "aplicativo", label: "Aplicativos" },
    { type: "dicionario", label: "Dicionários de Libras" },
    { type: "video", label: "Vídeos educativos" },
    { type: "material", label: "Materiais de apoio" },
    { type: "projeto", label: "Projetos de inclusão" },
];

function Recursos() {
    const [activeFilter, setActiveFilter] = useState("todos");

    // Quando a API estiver pronta, algo assim:
    // const [resources, setResources] = useState([]);
    // useEffect(() => {
    //     fetch("URL_DA_API/recursos")
    //         .then((res) => res.json())
    //         .then(setResources);
    // }, []);

    const filteredResources = resources.filter(
        (resource) => activeFilter === "todos" || resource.type === activeFilter
    );

    return (
        <>
            <Header mostrarNavegacao={false} />

            <main className="resources">
                {/* Topo com título */}
                <section className="resources-hero">
                    <div className="resources-container">
                        <h1 className="resources-title">Recursos para aprender Libras</h1>
                        <p className="resources-subtitle">
                            Filtre as indicações do guia. Cada recurso leva você à
                            fonte original.
                        </p>
                    </div>
                </section>

                {/* Filtros e lista */}
                <section className="resources-content">
                    <div className="resources-container">
                        <div className="resources-filters">
                            {filters.map((filter) => (
                                <button
                                    key={filter.type}
                                    type="button"
                                    className={
                                        activeFilter === filter.type
                                            ? "resources-filter resources-filter-active"
                                            : "resources-filter"
                                    }
                                    aria-pressed={activeFilter === filter.type}
                                    onClick={() => setActiveFilter(filter.type)}
                                >
                                    {activeFilter === filter.type && <span aria-hidden="true">✓ </span>}
                                    {filter.label}
                                </button>
                            ))}
                        </div>

                        <p className="resources-count">
                            {filteredResources.length === 1
                                ? "1 recurso encontrado"
                                : `${filteredResources.length} recursos encontrados`}
                        </p>

                        {filteredResources.length > 0 ? (
                            <div className="resources-grid">
                                {filteredResources.map((resource) => (
                                    <CardLearn
                                        key={resource.id}
                                        type={resource.type}
                                        title={resource.title}
                                        text={resource.text}
                                        linkTo={`/aprender/${resource.id}`}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="resources-empty">
                                Nenhum recurso encontrado nesta categoria.
                            </p>
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default Recursos;