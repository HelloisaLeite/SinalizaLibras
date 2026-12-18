from fastapi import APIRouter

router = APIRouter(
    prefix="/legislacoes",
    tags=["Recursos e Legislações"]
)


@router.get("/")
async def listar_recursos_e_legislacoes():
    return [
        {
            "id": 1,
            "type": "gratuito",
            "title": "Introdução à Libras",
            "text": "Curso online e gratuito da Escola Virtual de Governo para dar os primeiros passos.",
            "linkTo": "/aprender/1"
        },
        {
            "id": 2,
            "type": "pago",
            "title": "Academia de Libras",
            "text": "Escola online de língua de sinais com cursos pagos para diferentes níveis.",
            "linkTo": "/aprender/2"
        },
        {
            "id": 3,
            "type": "pago",
            "title": "Cursos de Libras na Udemy",
            "text": "Catálogo com cursos pagos de Libras criados por diferentes instrutores.",
            "linkTo": "/aprender/3"
        },
        {
            "id": 4,
            "type": "instituicao",
            "title": "INES",
            "text": "Instituto Nacional de Educação de Surdos, referência nacional na área.",
            "linkTo": "/aprender/4"
        },
        {
            "id": 5,
            "type": "instituicao",
            "title": "Letras Libras · UFSC",
            "text": "Graduação em Letras Libras da Universidade Federal de Santa Catarina.",
            "linkTo": "/aprender/5"
        },
        {
            "id": 6,
            "type": "instituicao",
            "title": "IFSC Câmpus Palhoça Bilíngue",
            "text": "Câmpus de ensino bilíngue em Libras e Português, em Santa Catarina.",
            "linkTo": "/aprender/6"
        },
        {
            "id": 7,
            "type": "legislacao",
            "title": "Lei de Libras — Lei nº 10.436/2002",
            "text": "Reconhece a Língua Brasileira de Sinais (Libras) como meio legal de comunicação e expressão.",
            "linkTo": "https://www.planalto.gov.br/ccivil_03/leis/2002/l10436.htm"
        },
        {
            "id": 8,
            "type": "legislacao",
            "title": "Decreto nº 5.626/2005",
            "text": "Regulamenta a Lei nº 10.436/2002 e estabelece disposições sobre o uso e o ensino da Libras.",
            "linkTo": "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/decreto/d5626.htm"
        }
    ]