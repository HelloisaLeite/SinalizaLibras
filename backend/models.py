from enum import Enum

from sqlalchemy import (
    Column, Integer, String, SmallInteger, Text,
    Boolean, DateTime, ForeignKey, UniqueConstraint,
    Enum as SQLAlchemyEnum, func
)
from sqlalchemy.orm import relationship

from database import Base


class TipoCusto(str, Enum):
    GRATUITO = "gratuito"
    PAGO = "pago"
    MISTO = "misto"


class Usuario(Base):
    __tablename__ = "usuarios"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String(120), nullable=False)
    email = Column(String(160), unique=True, nullable=False)
    senha_hash = Column(String(255), nullable=False)
    ativo = Column(Boolean, default=True, nullable=False)
    criado_em = Column(DateTime, server_default=func.now(), nullable=False)
    atualizado_em = Column(DateTime, server_default=func.now(), onupdate=func.now())

    tokens_recuperacao = relationship("TokenRecuperacaoSenha", back_populates="usuario")
    progresso_trilha = relationship("ProgressoTrilha", back_populates="usuario")
    favoritos = relationship("Favorito", back_populates="usuario")


class TokenRecuperacaoSenha(Base):
    __tablename__ = "tokens_recuperacao_senha"

    id = Column(Integer, primary_key=True, index=True)
    usuario_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    token_hash = Column(String(255), nullable=False)
    expira_em = Column(DateTime, nullable=False)
    usado_em = Column(DateTime, nullable=True)
    criado_em = Column(DateTime, server_default=func.now(), nullable=False)

    usuario = relationship("Usuario", back_populates="tokens_recuperacao")


class EtapaTrilha(Base):
    __tablename__ = "etapas_trilha"

    id = Column(Integer, primary_key=True, index=True)
    ordem = Column(SmallInteger, unique=True, nullable=False)
    titulo = Column(String(160), nullable=False)
    descricao = Column(Text, nullable=False)
    icone_mao = Column(String(30))

    progresso = relationship("ProgressoTrilha", back_populates="etapa")


class ProgressoTrilha(Base):
    __tablename__ = "progresso_trilha"

    id = Column(Integer, primary_key=True, index=True)
    usuario_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    etapa_id = Column(Integer, ForeignKey("etapas_trilha.id"), nullable=False)
    concluida_em = Column(DateTime, nullable=True)

    usuario = relationship("Usuario", back_populates="progresso_trilha")
    etapa = relationship("EtapaTrilha", back_populates="progresso")

    __table_args__ = (
        UniqueConstraint("usuario_id", "etapa_id", name="uq_usuario_etapa"),
    )


class Categoria(Base):
    __tablename__ = "categorias"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(60), unique=True, nullable=False)
    nome = Column(String(80), nullable=False)
    icone = Column(String(40))
    tom = Column(String(1))
    ordem = Column(SmallInteger, nullable=False)

    recursos = relationship("Recurso", back_populates="categoria")


class Recurso(Base):
    __tablename__ = "recursos"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(100), unique=True, nullable=False)
    nome = Column(String(160), nullable=False)
    categoria_id = Column(Integer, ForeignKey("categorias.id"), nullable=False)
    resumo = Column(String(255), nullable=False)
    descricao = Column(Text, nullable=False)
    url_externa = Column(String(500), nullable=False)
    site = Column(String(120))
    tipo_custo = Column(
        SQLAlchemyEnum(
            TipoCusto,
            name="custo_tipo",
            values_callable=lambda enum: [item.value for item in enum]
        ),
        nullable=False
    )
    ativo = Column(Boolean, default=True, nullable=False)
    criado_em = Column(DateTime, server_default=func.now(), nullable=False)
    atualizado_em = Column(DateTime, server_default=func.now(), onupdate=func.now())

    categoria = relationship("Categoria", back_populates="recursos")
    informacoes = relationship("RecursoInformacao", back_populates="recurso")
    passos = relationship("RecursoPasso", back_populates="recurso")
    favoritos = relationship("Favorito", back_populates="recurso")


class RecursoInformacao(Base):
    __tablename__ = "recurso_informacoes"

    id = Column(Integer, primary_key=True, index=True)
    recurso_id = Column(Integer, ForeignKey("recursos.id"), nullable=False)
    rotulo = Column(String(60), nullable=False)
    valor = Column(String(255), nullable=False)
    ordem = Column(SmallInteger, nullable=False)

    recurso = relationship("Recurso", back_populates="informacoes")


class RecursoPasso(Base):
    __tablename__ = "recurso_passos"

    id = Column(Integer, primary_key=True, index=True)
    recurso_id = Column(Integer, ForeignKey("recursos.id"), nullable=False)
    ordem = Column(SmallInteger, nullable=False)
    texto = Column(String(255), nullable=False)

    recurso = relationship("Recurso", back_populates="passos")


class Favorito(Base):
    __tablename__ = "favoritos"

    id = Column(Integer, primary_key=True, index=True)
    usuario_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    recurso_id = Column(Integer, ForeignKey("recursos.id"), nullable=False)

    usuario = relationship("Usuario", back_populates="favoritos")
    recurso = relationship("Recurso", back_populates="favoritos")

    __table_args__ = (
        UniqueConstraint("usuario_id", "recurso_id", name="uq_usuario_recurso_favorito"),
    )