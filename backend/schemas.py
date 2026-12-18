from typing import Optional

from pydantic import BaseModel, ConfigDict, EmailStr

from models import TipoCusto


class UsuarioCadastro(BaseModel):
    nome: str
    email: EmailStr
    senha: str


class UsuarioLogin(BaseModel):
    email: EmailStr
    senha: str


class UsuarioResposta(BaseModel):
    id: int
    nome: str
    email: EmailStr
    ativo: bool

    model_config = ConfigDict(from_attributes=True)


class CategoriaCriar(BaseModel):
    slug: str
    nome: str
    icone: Optional[str] = None
    tom: Optional[str] = None
    ordem: int


class CategoriaResposta(CategoriaCriar):
    id: int

    model_config = ConfigDict(from_attributes=True)


class RecursoCriar(BaseModel):
    slug: str
    nome: str
    categoria_id: int
    resumo: str
    descricao: str
    url_externa: str
    site: Optional[str] = None
    tipo_custo: TipoCusto


class RecursoResposta(RecursoCriar):
    id: int
    ativo: bool

    model_config = ConfigDict(from_attributes=True)